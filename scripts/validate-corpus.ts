/**
 * Validates every briefing in public/corpus/, checks casting determinism, and
 * checks that each briefing has a research dossier containing every source it
 * cites (research/<briefingId>/dossier.json), and that no transcript has
 * wording a speech engine cannot read (lib/speech.ts). Also checks that the
 * manifest's `sides` (the flags on the scenario cards) are current.
 *   npm run validate:corpus
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { validateFactionBriefing } from '../src/lib/validateBriefing';
import { castingDirector } from '../src/lib/castingDirector';
import { speechHazards } from '../src/lib/speech';
import { validateDossier } from './lib/dossier';
import { renderPortraitsTodo, TODO_PATH } from './lib/portraitsTodo';
import { deriveSides, readManifest } from './lib/sides';

const dir = resolve(import.meta.dirname, '../public/corpus');
const researchDir = resolve(import.meta.dirname, '../research');
let failed = false;

for (const file of readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'manifest.json')) {
  const result = validateFactionBriefing(JSON.parse(readFileSync(join(dir, file), 'utf8')));
  if (!result.ok) {
    failed = true;
    console.error(`✗ ${file}\n  ${result.errors.join('\n  ')}`);
    continue;
  }
  const b = result.briefing;
  const a = castingDirector.cast(b);
  const again = castingDirector.cast(b);
  const voices = Object.values(a).map((v) => v.voiceId);
  if (JSON.stringify(a) !== JSON.stringify(again) || new Set(voices).size !== voices.length) {
    failed = true;
    console.error(`✗ ${file}: casting is not deterministic or shares a voice`);
    continue;
  }
  const dossierPath = join(researchDir, b.briefingId, 'dossier.json');
  if (!existsSync(dossierPath)) {
    failed = true;
    console.error(`✗ ${file}: no research dossier at research/${b.briefingId}/dossier.json`);
    continue;
  }
  const dossier = validateDossier(JSON.parse(readFileSync(dossierPath, 'utf8')));
  if (!dossier.ok) {
    failed = true;
    console.error(`✗ ${file}: research dossier is malformed\n  ${dossier.errors.join('\n  ')}`);
    continue;
  }
  const known = new Map(dossier.dossier.sources.map((s) => [s.sourceId, s.url]));
  const strays = b.sources.filter((s) => known.get(s.sourceId) !== s.url).map((s) => s.sourceId);
  if (strays.length) {
    failed = true;
    console.error(`✗ ${file}: cites sources missing from (or different in) its dossier: ${strays.join(', ')}`);
    continue;
  }
  const hazards = [
    ...Object.values(b.nodes).flatMap((n) => speechHazards(n.transcript).map((h) => `${n.nodeId}: "${h.text}": ${h.advice}`)),
    // The replay is spoken too.
    ...(b.replay ? [b.replay.otherwise.text, ...b.replay.scenes.flatMap((sc) => sc.shots.map((sh) => sh.text))] : []).flatMap((text, i) => speechHazards(text).map((h) => `replay text ${i}: "${h.text}": ${h.advice}`)),
  ];
  if (hazards.length) {
    failed = true;
    console.error(`✗ ${file}: transcript wording that text-to-speech misreads\n  ${hazards.join('\n  ')}`);
    continue;
  }
  // Inference is allowed only where the scenario card says so.
  const marked = JSON.stringify(b).match(/"(inference|inferred|assumed)":/g)?.length ?? 0;
  const tier = readManifest().find((m) => m.battleId === b.battleId)?.historicalConfidenceTier;
  if (marked > 0 && tier !== 'TIER_4_SPECULATIVE' && tier !== 'TIER_5_LEGENDARY') {
    failed = true;
    console.error(`✗ ${file}: marks ${marked} elements as inferred or assumed, but its battle is not TIER_4_SPECULATIVE or TIER_5_LEGENDARY in manifest.json`);
    continue;
  }
  // A legend says it is one, and nothing else does.
  if ((b.legend !== undefined) !== (tier === 'TIER_5_LEGENDARY')) {
    failed = true;
    console.error(`✗ ${file}: ${b.legend !== undefined ? 'carries `legend` but its battle is not TIER_5_LEGENDARY in manifest.json' : 'its battle is TIER_5_LEGENDARY but the briefing has no `legend` sentence'}`);
    continue;
  }
  const cast = Object.entries(a).map(([role, v]) => `${role}=${v.voiceId}`).join(', ');
  console.log(`✓ ${file}: ${Object.keys(b.nodes).length} nodes, ${b.mapFeatures.length} map features, ${b.sources.length} sources, cast ${cast}`);
}

const manifest = readManifest();
const { sides, errors: sideErrors } = deriveSides(manifest);
const stale = manifest.filter((b) => JSON.stringify(b.sides ?? []) !== JSON.stringify(sides.get(b.battleId) ?? [])).map((b) => b.battleId);
if (sideErrors.length || stale.length) {
  failed = true;
  const lines = [...sideErrors, ...(stale.length ? [`sides out of date for ${stale.join(', ')}: run \`npm run make:sides\``] : [])];
  console.error(`✗ manifest.json\n  ${lines.join('\n  ')}`);
} else {
  console.log(`✓ manifest.json: ${manifest.length} battles, sides current`);
}

const todo = renderPortraitsTodo(manifest);
if (todo.errors.length || !existsSync(TODO_PATH) || readFileSync(TODO_PATH, 'utf8') !== todo.text) {
  failed = true;
  console.error(`✗ portraits-to-generate.md\n  ${[...todo.errors, 'out of date: run `npm run make:portraits-todo`'].join('\n  ')}`);
} else {
  console.log(`✓ portraits-to-generate.md: current, ${todo.listed} people without a portrait`);
}

process.exit(failed ? 1 : 0);
