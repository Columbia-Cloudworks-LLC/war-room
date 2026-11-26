/**
 * Offline battle compiler.
 *
 * Writes one faction's briefing from a research dossier (research/<id>/dossier.json,
 * produced by the research-battle skill). The model may state only facts that
 * are usable claims in the dossier and must cite their sources; the schema
 * restricts citations to the dossier's source ids. Checks the result with the
 * same validator the app uses, and writes it to public/corpus/.
 * Runs on your machine only; the API key never reaches the browser.
 *
 *   npm run compile:battle -- --dossier research/<id>/dossier.json --battle "Operation Overlord" --date 1944-06-05 --faction "Allied"
 *   npm run compile:battle -- --dossier ... --battle "..." --date ... --faction "..." --dry-run
 *
 * Options
 *   --dossier    Research dossier to write from (required)
 *   --battle     Battle or operation name (required)
 *   --date       ISO date of the decision moment (required)
 *   --faction    Faction whose command post the user sits in (required)
 *   --moment     The decision to dramatise, in a phrase (optional but recommended)
 *   --theater    Basemap id; must exist in the skin (default ENGLISH_CHANNEL)
 *   --skin       eraSkinId (default wwii-plotting-room)
 *   --accents    Comma-separated BCP-47 tags for casting (default en-GB)
 *   --nodes      Number of briefing nodes to request (default 6)
 *   --model      Claude model id (default claude-opus-5-5)
 *   --retries    Repair attempts after a failed validation (default 2)
 *   --dry-run    Print the request and exit without calling the API
 *
 * The schema guarantees shape and that every citation exists in the dossier;
 * it cannot prove a sentence matches its citation. Audit with the
 * fact-check-briefing skill before publishing.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import Anthropic from '@anthropic-ai/sdk';
import { castingDirector } from '../src/lib/castingDirector';
import { usableClaims, validateDossier, type Dossier } from './lib/dossier';
import { validateFactionBriefing } from '../src/lib/validateBriefing';
import {
  ADVISOR_ROLES,
  SPEAKER_GENDERS,
  ALLEGIANCES,
  CONFIDENCE_TIERS,
  FEATURE_KINDS,
  OVERLAY_TYPES,
  PLOT_CONFIDENCES,
  PLOT_VERDICTS,
  THEATER_IDS,
  type BattleManifest,
  type BriefingNode,
  type FactionBriefing,
  type GeoPoint,
  type HistoricalConfidenceTier,
  type MapFeature,
  type PlotCorrection,
  type Source,
  type TheaterId,
} from '../src/types/briefing';

const CORPUS_DIR = resolve(import.meta.dirname, '../public/corpus');

// ---------------------------------------------------------------------------
// Wire schema
//
// Structured outputs accept a subset of JSON Schema: every object needs
// additionalProperties: false, so a map with free-form keys (our `nodes`)
// cannot be expressed. The model therefore returns nodes as an array and
// optional fields as null; `toBriefing` reshapes that into a FactionBriefing.
// Rules the schema cannot state (three choices, anchors resolve, trigger terms
// present) are enforced afterwards by validateFactionBriefing.
// ---------------------------------------------------------------------------

const str = { type: 'string' } as const;
const geo = { $ref: '#/$defs/geo' } as const;
const obj = (properties: Record<string, unknown>) => ({
  type: 'object',
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});

function wireSchema(sourceIdEnum: string[]) {
  const cites = { sourceIds: { type: 'array', items: { type: 'string', enum: sourceIdEnum }, description: 'Dossier sources supporting this element; at least one' } };

  const MAP_STATE = obj({
    center: geo,
    zoom: { type: 'number', description: '1 shows the whole theater; 4 a corps sector; 8 a single port or beach' },
    overlayType: { type: 'string', enum: OVERLAY_TYPES },
    crosshairTarget: obj({ lat: { type: 'number' }, lon: { type: 'number' }, label: str }),
  });

  const FEATURE_PROPS = {
    featureId: str,
    kind: { type: 'string', enum: FEATURE_KINDS },
    label: str,
    allegiance: { type: 'string', enum: ALLEGIANCES },
    confidence: { type: 'string', enum: PLOT_CONFIDENCES },
    position: { anyOf: [geo, { type: 'null' }], description: 'Required unless kind is ROUTE or FRONT' },
    path: { type: 'array', items: geo, description: 'Two or more points for ROUTE and FRONT; empty otherwise' },
    radiusKm: { anyOf: [{ type: 'number' }, { type: 'null' }], description: 'Required for ZONE and HERD; null otherwise' },
    headcount: { anyOf: [{ type: 'integer' }, { type: 'null' }], description: 'HERD only: the number of animals reported; null otherwise' },
    overlays: { type: 'array', items: { type: 'string', enum: OVERLAY_TYPES }, description: 'Empty = always visible' },
    ...cites,
  };

  return {
    $defs: { geo: obj({ lat: { type: 'number' }, lon: { type: 'number' } }) },
    ...obj({
      manifest: obj({
        title: str,
        date: { type: 'string', description: 'Local date-time of the decision moment, YYYY-MM-DDTHH:mm' },
        coordinates: geo,
        historicalConfidenceTier: { type: 'string', enum: CONFIDENCE_TIERS },
      }),
      factionName: str,
      commanderTitle: str,
      setting: obj({ location: str, localTime: str, dateLabel: str }),
      advisors: {
        type: 'array',
        items: obj({
          role: { type: 'string', enum: ADVISOR_ROLES },
          rank: str,
          name: str,
          post: str,
          speaker: obj({
            gender: { type: 'string', enum: SPEAKER_GENDERS },
            accent: { type: 'string', description: 'BCP-47 tag for where they were born and raised, e.g. en-GB, en-GB-scotland, en-US' },
            age: { type: 'integer', description: 'Whole years at the decision moment, from the dossier birth year' },
          }),
          ...cites,
        }),
      },
      rootNodeId: str,
      nodes: {
        type: 'array',
        items: obj({
          nodeId: str,
          parentId: { anyOf: [str, { type: 'null' }] },
          advisorRole: { type: 'string', enum: ADVISOR_ROLES },
          title: str,
          summaryText: str,
          transcript: str,
          mapState: MAP_STATE,
          ...cites,
          keywordAnchors: {
            type: 'array',
            items: obj({
              anchorId: str,
              triggerTerm: { type: 'string', description: 'A phrase copied character for character from this node\'s transcript' },
              targetAdvisorRole: { type: 'string', enum: ADVISOR_ROLES },
              targetNodeId: str,
            }),
          },
        }),
      },
      mapFeatures: { type: 'array', items: obj(FEATURE_PROPS) },
      decisionGate: obj({
        prompt: str,
        choices: { type: 'array', items: obj({ choiceId: str, label: str, rationale: str, isHistorical: { type: 'boolean' }, outcome: str, ...cites }) },
        historicalOutcome: str,
        ...cites,
        groundTruth: { type: 'array', items: obj({ believed: str, actual: str, ...cites }) },
        groundTruthMap: {
          anyOf: [
            obj({
              mapState: MAP_STATE,
              corrections: {
                type: 'array',
                items: obj({
                  featureId: { type: 'string', description: 'A mapFeatures id' },
                  verdict: { type: 'string', enum: PLOT_VERDICTS },
                  actualPosition: { anyOf: [geo, { type: 'null' }], description: 'Where it really was; required for MISPLACED, null otherwise' },
                  note: str,
                  ...cites,
                }),
              },
              unplotted: { type: 'array', items: obj({ ...FEATURE_PROPS, note: str }) },
            }),
            { type: 'null' },
          ],
        },
      }),
      editorialNote: str,
    }),
  };
}

type WireFeature = Omit<MapFeature, 'position' | 'path' | 'radiusKm' | 'headcount'> & { position: GeoPoint | null; path: GeoPoint[]; radiusKm: number | null; headcount: number | null };

interface Wire {
  manifest: { title: string; date: string; coordinates: GeoPoint; historicalConfidenceTier: HistoricalConfidenceTier };
  factionName: string;
  commanderTitle: string;
  setting: FactionBriefing['setting'];
  advisors: FactionBriefing['advisors'];
  rootNodeId: string;
  nodes: BriefingNode[];
  mapFeatures: WireFeature[];
  decisionGate: Omit<FactionBriefing['decisionGate'], 'groundTruthMap'> & {
    groundTruthMap: {
      mapState: BriefingNode['mapState'];
      corrections: (Omit<PlotCorrection, 'actualPosition'> & { actualPosition: GeoPoint | null })[];
      unplotted: (WireFeature & { note: string })[];
    } | null;
  };
  editorialNote: string;
}

// ---------------------------------------------------------------------------
// Prompts
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are a military historian compiling a staff briefing for an interactive documentary. The user sits in a historical commander's chair at one decision moment and hears their staff report.

Register
- Clinical staff-officer prose: weather, terrain, order of battle, movement, supply, timing, signals, and how confident the staff were in each.
- No moral commentary, no hindsight, no modern idiom, no heroics. Describe operations; do not judge causes or peoples.
- Use the ranks, appointments, place names and unit designations current at the time.

Fog of war (the central rule)
- Every transcript and every map feature states only what THIS staff believed at THIS moment, including their errors and gaps. Mark uncertain plots PROBABLE or SUSPECTED.
- Anything learned later belongs only in decisionGate (outcome, historicalOutcome, groundTruth). Each groundTruth item pairs a belief voiced in the briefing with what was actually the case.
- decisionGate.groundTruthMap redraws the map with hindsight. Add a correction for each plotted feature whose truth is documented: AS_PLOTTED (real, where plotted), MISPLACED (real, elsewhere; give actualPosition, which may lie outside the theater) or GHOST (never there). Put what the staff never plotted at all in unplotted, as CONFIRMED features with ids unused by mapFeatures. Each note is one or two sentences. Use null if nothing about the map can be stated with confidence.

Sources (the governing rule)
- You are given a research dossier of sourced claims. State ONLY facts that a dossier claim supports, worded no more strongly than the claim. If something you know is not in the dossier, leave it out, even if it would make the briefing richer.
- Every advisor, node, map feature, choice, ground-truth item, correction and the decision gate itself lists in sourceIds the dossier sources of the claims it relies on.
- Claims marked AT_THE_TIME may be used anywhere. Claims marked HINDSIGHT may be used only in decisionGate.

Accuracy
- Advisors must be the real officers who held those appointments, as the dossier's ADVISOR claims establish. Never invent a person; use fewer advisors if the dossier names fewer.
- Each advisor's speaker (gender, accent, age) picks the voice that reads them, so take it from the dossier's ADVISOR claims: accent from where they were born and raised (en-GB-scotland for a Scot, en-GB for an Englishman, en-US for an American), age from the birth year. Cite those claims' sources in the advisor's sourceIds.
- Transcripts are reconstructions in the advisor's voice. Do not present invented wording as a recorded quotation.
- Prefer a hedged figure ("about", "some") to a precise one you cannot support. Coordinates must be real-world latitude and longitude.
- manifest.title names the battle and the decision and carries no date (manifest.date holds it).
- Set manifest.historicalConfidenceTier honestly, and use editorialNote to say what is reconstructed or disputed.

Structure
- Nodes form a tree by parentId (root has null) and a web by keywordAnchors. Every node except the root must be the target of at least one anchor, and most anchors should lead to a DIFFERENT advisor, so that one officer's remark opens another's report.
- A triggerTerm is a short phrase (2 to 6 words) copied character for character from that node's transcript. targetAdvisorRole must equal the target node's advisorRole. No node links to itself.
- Each transcript is 130 to 190 words, addressed to the commander, and plain enough to be read aloud.
- Each node's mapState frames what that advisor is talking about; crosshairTarget is the single most important point in the report.
- Map features: ROUTE and FRONT use path (two or more points); ZONE uses position and radiusKm; everything else uses position. Animals (a herd, a flock, a mob) are HERD, not UNIT: position is the centre of where they may be, radiusKm how far they range, headcount the number reported. A formation that exists only in a deception plan is NOTIONAL.
- decisionGate has exactly three choices, exactly one with isHistorical true. Counterfactual outcomes must be labelled as assessments and rest on documented facts.`;

interface Options {
  dossier: Dossier;
  battle: string;
  date: string;
  faction: string;
  moment?: string;
  theater: TheaterId;
  skin: string;
  accents: string[];
  nodes: number;
  model: string;
  retries: number;
  dryRun: boolean;
}

function userPrompt(o: Options): string {
  const claims = usableClaims(o.dossier).map(({ claimId, topic, timeframe, text, evidence }) => ({
    claimId,
    topic,
    timeframe,
    text,
    sourceIds: [...new Set(evidence.map((e) => e.sourceId))],
  }));
  return [
    `Decision moment: ${o.dossier.decisionMoment}`,
    `Research dossier (the only facts you may state):\n${JSON.stringify(claims, null, 1)}`,
    `Battle or operation: ${o.battle}`,
    `Date of the decision moment: ${o.date}`,
    `Faction and command post: ${o.faction}`,
    o.moment ? `Decision to dramatise: ${o.moment}` : 'Choose the single most consequential command decision this faction faced on or about that date.',
    `Map theater: ${o.theater}. Keep every coordinate inside that theater.`,
    `Write exactly ${o.nodes} nodes, shared between at least three advisors with different roles.`,
    'Use lower_snake_case ids, prefixed by role for nodes (for example wx_, intel_, log_, ops_).',
  ].join('\n');
}

// ---------------------------------------------------------------------------
// Reshaping and ids
// ---------------------------------------------------------------------------

const slug = (s: string) =>
  s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

function ids(o: Options) {
  const battleId = `${slug(o.battle)}_${o.date.slice(0, 4)}`;
  const factionId = slug(o.faction);
  return { battleId, factionId, briefingId: `${battleId}__${factionId}` };
}

/** Wire shape -> FactionBriefing. Ids and config come from the CLI, never from the model. */
function fromWireFeature<F extends WireFeature>({ position, path, radiusKm, headcount, ...rest }: F): MapFeature {
  return {
    ...(rest as Omit<MapFeature, 'position' | 'path' | 'radiusKm' | 'headcount'>),
    ...(headcount != null ? { headcount } : {}),
    ...(position ? { position } : {}),
    ...(path.length > 0 ? { path } : {}),
    ...(radiusKm != null ? { radiusKm } : {}),
  };
}

/** Every sourceId the briefing cites, wherever it appears. */
function citedIds(value: unknown, into = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((v) => citedIds(v, into));
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) {
      if (k === 'sourceIds' && Array.isArray(v)) v.forEach((id) => typeof id === 'string' && into.add(id));
      else citedIds(v, into);
    }
  return into;
}

function toBriefing(wire: Wire, o: Options): FactionBriefing {
  const { battleId, briefingId } = ids(o);
  const { groundTruthMap, ...gate } = wire.decisionGate;
  // Sources come from the dossier, never from the model, and only those cited.
  const cited = citedIds(wire);
  const sources: Source[] = o.dossier.sources.filter((s) => cited.has(s.sourceId));
  return {
    briefingId,
    battleId,
    factionName: wire.factionName,
    commanderTitle: wire.commanderTitle,
    setting: wire.setting,
    eraSkinId: o.skin,
    theaterId: o.theater,
    accentPool: o.accents,
    advisors: wire.advisors,
    rootNodeId: wire.rootNodeId,
    nodes: Object.fromEntries(wire.nodes.map((n) => [n.nodeId, n])),
    mapFeatures: wire.mapFeatures.map(fromWireFeature),
    decisionGate: {
      ...gate,
      ...(groundTruthMap
        ? {
            groundTruthMap: {
              mapState: groundTruthMap.mapState,
              corrections: groundTruthMap.corrections.map(({ actualPosition, ...c }) => ({ ...c, ...(actualPosition ? { actualPosition } : {}) })),
              unplotted: groundTruthMap.unplotted.map((f) => ({ ...fromWireFeature(f), note: f.note })),
            },
          }
        : {}),
    },
    editorialNote: wire.editorialNote,
    sources,
  };
}

function upsertManifest(wire: Wire, o: Options, briefing: FactionBriefing, file: string): void {
  const path = resolve(CORPUS_DIR, 'manifest.json');
  const manifest: BattleManifest[] = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : [];
  const { battleId, factionId } = ids(o);
  let battle = manifest.find((b) => b.battleId === battleId);
  if (!battle) {
    battle = { battleId, ...wire.manifest, availableFactions: [] };
    manifest.push(battle);
  }
  battle.availableFactions = [
    ...battle.availableFactions.filter((f) => f.factionId !== factionId),
    { factionId, factionName: briefing.factionName, briefingFile: file },
  ];
  writeFileSync(path, JSON.stringify(manifest, null, 2) + '\n');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function readOptions(): Options {
  const { values } = parseArgs({
    options: {
      dossier: { type: 'string' },
      battle: { type: 'string' },
      date: { type: 'string' },
      faction: { type: 'string' },
      moment: { type: 'string' },
      theater: { type: 'string', default: 'ENGLISH_CHANNEL' },
      skin: { type: 'string', default: 'wwii-plotting-room' },
      accents: { type: 'string', default: 'en-GB' },
      nodes: { type: 'string', default: '6' },
      model: { type: 'string', default: 'claude-opus-5-5' },
      retries: { type: 'string', default: '2' },
      'dry-run': { type: 'boolean', default: false },
    },
  });
  const fail = (m: string): never => {
    console.error(`${m}\nUsage: npm run compile:battle -- --dossier research/<id>/dossier.json --battle "<name>" --date YYYY-MM-DD --faction "<name>" [--moment "..."] [--dry-run]`);
    process.exit(2);
  };
  if (!values.dossier) fail('Missing --dossier. Research the battle first (research-battle skill); briefings are written only from sourced claims.');
  if (!values.battle || !values.date || !values.faction) fail('Missing --battle, --date or --faction.');
  const parsed = validateDossier(JSON.parse(readFileSync(resolve(values.dossier!), 'utf8')));
  if (!parsed.ok) fail(`Dossier is malformed:\n  ${parsed.errors.join('\n  ')}`);
  const dossier = (parsed as { ok: true; dossier: Dossier }).dossier;
  if (usableClaims(dossier).length === 0) fail('The dossier has no usable claims.');
  if (!/^\d{4}-\d{2}-\d{2}/.test(values.date!)) fail('--date must start with YYYY-MM-DD.');
  if (!(THEATER_IDS as readonly string[]).includes(values.theater!))
    fail(`Unknown --theater "${values.theater}". Basemaps available: ${THEATER_IDS.join(', ')}. Add geometry under src/components/skins/*/basemaps and register the id in src/types/briefing.ts.`);
  return {
    dossier,
    battle: values.battle!,
    date: values.date!,
    faction: values.faction!,
    moment: values.moment,
    theater: values.theater as TheaterId,
    skin: values.skin!,
    accents: values.accents!.split(',').map((s) => s.trim()).filter(Boolean),
    nodes: Math.max(3, Number(values.nodes) || 6),
    model: values.model!,
    retries: Math.max(0, Number(values.retries) || 0),
    dryRun: values['dry-run']!,
  };
}

async function main(): Promise<void> {
  try {
    process.loadEnvFile(resolve(import.meta.dirname, '../.env'));
  } catch {
    /* no .env file; rely on the environment */
  }
  const o = readOptions();
  const { briefingId } = ids(o);
  const file = `${briefingId}.json`;

  const request = {
    model: o.model,
    max_tokens: 20000,
    system: SYSTEM_PROMPT,
    output_config: { format: { type: 'json_schema' as const, schema: wireSchema(o.dossier.sources.map((s) => s.sourceId)) } },
  };
  const messages: Anthropic.MessageParam[] = [{ role: 'user', content: userPrompt(o) }];

  if (o.dryRun) {
    console.log(JSON.stringify({ ...request, messages, wouldWrite: `public/corpus/${file}` }, null, 2));
    return;
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('ANTHROPIC_API_KEY is not set. Put it in .env (see .env.example) or export it.');
    process.exit(2);
  }

  const client = new Anthropic();

  for (let attempt = 0; attempt <= o.retries; attempt++) {
    console.error(`Compiling ${briefingId} with ${o.model} (attempt ${attempt + 1} of ${o.retries + 1})…`);
    // Streamed so a long generation is not cut off by an HTTP timeout.
    const message = await client.messages.stream({ ...request, messages }).finalMessage();

    if (message.stop_reason === 'refusal') throw new Error('The model declined this request. Rephrase --moment in operational terms and try again.');
    if (message.stop_reason === 'max_tokens') throw new Error('Output was cut off at max_tokens, so the JSON is incomplete. Lower --nodes or raise max_tokens.');

    const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('');
    const wire = JSON.parse(text) as Wire;
    const briefing = toBriefing(wire, o);
    const result = validateFactionBriefing(briefing);

    if (result.ok) {
      castingDirector.cast(result.briefing); // throws if the accent pool cannot voice every advisor
      mkdirSync(CORPUS_DIR, { recursive: true });
      writeFileSync(resolve(CORPUS_DIR, file), JSON.stringify(result.briefing, null, 2) + '\n');
      upsertManifest(wire, o, result.briefing, file);
      console.error(`Wrote public/corpus/${file} (${Object.keys(result.briefing.nodes).length} nodes, ${message.usage.output_tokens} output tokens).`);
      console.error('Every element cites the dossier. Run the fact-check-briefing skill to confirm each sentence matches its citations before publishing.');
      return;
    }

    console.error(`Validation failed:\n  ${result.errors.join('\n  ')}`);
    messages.push(
      { role: 'assistant', content: text },
      {
        role: 'user',
        content: `That briefing failed validation. Return the complete corrected briefing, changing only what is needed to fix these errors:\n- ${result.errors.join('\n- ')}`,
      },
    );
  }
  throw new Error(`Still invalid after ${o.retries + 1} attempts. Nothing was written.`);
}

main().catch((e: unknown) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
