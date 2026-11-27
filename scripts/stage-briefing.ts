/**
 * Staging tool: writes a briefing's per-sentence visuals (`exhibits`, `weather`
 * and node `beats`) into public/corpus/<id>.json from two research files, so staging is
 * authored and reviewed like the rest of the research and can be rebuilt.
 *
 *   npm run stage -- <briefingId> --sentences   print every node's sentences, numbered, with any beats
 *   npm run stage -- <briefingId>               merge staging into the briefing, validate, write
 *   npm run stage -- <briefingId> --check       merge and validate without writing
 *   npm run stage -- <briefingId> --extract     write research/<id>/staging.json from a staged briefing
 *
 * Inputs (research/<briefingId>/):
 *   staging.json   what is shown sentence by sentence (see `StagingFile` below)
 *   exhibits.json  ARCHIVAL exhibits found in archives (optional; an array of `Exhibit`)
 *   portraits.json who the user plays, the national flag, and archive portraits of the
 *                  commander and advisors (optional; see `PortraitsFile` below)
 *   replay.json    the historical order played out on the map (optional; see `ReplayFile` below)
 *
 * The merge keeps only exhibits some beat uses (warning about archival ones
 * left over), places `exhibits` after `mapFeatures`, adds every source the
 * exhibits cite to `briefing.sources` from the dossier (and removes sources
 * nothing cites any more), and refuses to write
 * a briefing that fails `validateFactionBriefing`. The rest of the briefing is
 * untouched. Beats are matched to sentences by position, so after editing a
 * transcript run --sentences and fix staging.json before merging again.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { splitSentences } from '../src/lib/sentences';
import { gestureChain } from '../src/lib/staging';
import { spanSeconds } from '../src/lib/timeline';
import { validateFactionBriefing } from '../src/lib/validateBriefing';
import type { AdvisorRole, CommanderProfile, Exhibit, FactionBriefing, FactionFlag, GeoPoint, Gesture, MapRef, Portrait, Replay, SentenceBeat, Source, WeatherPicture } from '../src/types/briefing';
import { usableClaims, validateDossier } from './lib/dossier';
import { parseWhen } from './lib/when';

/** A named place: written once, referred to from beats as "@key". */
type Place = GeoPoint & { label: string };
type StagedRef = MapRef | `@${string}`;
type StagedGesture = Omit<Gesture, 'refs' | 'flows' | 'then'> & { refs: StagedRef[]; flows?: StagedRef[][]; then?: StagedGesture };
type StagedBeat = Omit<SentenceBeat, 'gesture'> & { gesture?: StagedGesture };

export interface StagingFile {
  briefingId: string;
  /** Unplotted places the beats point at, from research/<id>/gazetteer.md. */
  places?: Record<string, Place>;
  /** RECONSTRUCTION exhibits (and any ARCHIVAL ones not kept in exhibits.json). */
  exhibits: Exhibit[];
  /** Weather pictures the beats lay over the chart (`beat.weather`). Each cites the sources for what the sentence says of the weather. */
  weather?: WeatherPicture[];
  /** One array per staged node: exactly one beat per sentence, in order. */
  beats: Record<string, StagedBeat[]>;
}

/**
 * research/<id>/portraits.json. Each portrait and the flag cite the dossier
 * source for the archive's catalogue record, backed by a claim quoting it.
 */
export interface PortraitsFile {
  briefingId: string;
  /** Omitted until the commander's likeness is found (the skin falls back to the title). */
  commander?: CommanderProfile;
  /** Omitted where the state had no national flag, unless the user picks a modern emblem (named as such). */
  flag?: FactionFlag;
  /** Keyed by advisor role; a role left out shows a silhouette. */
  advisors: Partial<Record<AdvisorRole, Portrait>>;
  /** Keyed by node id: the likeness of the person a document's passage records (`BriefingNode.records`). */
  records?: Record<string, Portrait>;
}

/**
 * research/<id>/replay.json: a `Replay` (src/types/briefing.ts) written for authors.
 *   - Any place (`position`, `to`, `from`, `at`, `center`, and the entries of `via`, `front`,
 *     `points`, `path`, `paths`, `lowWater` and `highWater`) may be "@key", looked up in `places`.
 *   - Every cited element (`otherwise`, `result`, `ground`, each force, each work, each shore and each shot) lists
 *     `claims`: the dossier claim ids it rests on. Its `sourceIds` are derived from them, and a
 *     claim that is unknown, CUT or an unverified HIGH is refused. Hindsight claims are welcome
 *     here: the replay is shown only after the order is given.
 */
export interface ReplayFile {
  briefingId: string;
  places?: Record<string, GeoPoint & { label?: string }>;
  replay: unknown;
}

const ROOT = resolve(import.meta.dirname, '..');
const id = process.argv[2];
const flags = new Set(process.argv.slice(3));
if (!id || id.startsWith('--')) {
  console.error('usage: npm run stage -- <briefingId> [--sentences | --check | --extract]');
  process.exit(2);
}
const paths = {
  briefing: resolve(ROOT, 'public/corpus', `${id}.json`),
  staging: resolve(ROOT, 'research', id, 'staging.json'),
  archival: resolve(ROOT, 'research', id, 'exhibits.json'),
  portraits: resolve(ROOT, 'research', id, 'portraits.json'),
  replay: resolve(ROOT, 'research', id, 'replay.json'),
  dossier: resolve(ROOT, 'research', id, 'dossier.json'),
};
const readJson = <T>(p: string): T => JSON.parse(readFileSync(p, 'utf8')) as T;
const writeJson = (p: string, v: unknown) => writeFileSync(p, `${JSON.stringify(v, null, 2)}\n`);
const briefing = readJson<FactionBriefing>(paths.briefing);

if (flags.has('--sentences')) {
  for (const node of Object.values(briefing.nodes)) {
    console.log(`\n## ${node.nodeId} (${node.advisorRole}): ${node.title}   overlay ${node.mapState.overlayType}, zoom ${node.mapState.zoom}`);
    splitSentences(node.transcript).forEach((s, i) => {
      const beat = node.beats?.[i];
      const shows = beat
        ? [
            beat.focus && `focus ${beat.focus.join(',')}`,
            gestureChain(beat.gesture)
              .map((g) => `${g.earlier ? `(${g.earlier}) ` : ''}${g.kind}${g.leg ? ` ${g.leg}` : ''} ${[...g.refs, ...(g.flows ?? []).flat()].map((r) => ('featureId' in r ? r.featureId : r.label)).join(' → ')}`)
              .join(' then '),
            beat.exhibit && `exhibit ${beat.exhibit.exhibitId}${beat.exhibit.highlight ? `[${beat.exhibit.highlight.join(',')}]` : ''}`,
            beat.underlay && `under ${beat.underlay.join('+')}`,
            beat.weather && `weather ${beat.weather.weatherId}${beat.weather.frame === undefined ? '' : `[${beat.weather.frame}]`}`,
            beat.frame && `frame z${beat.frame.zoom}`,
          ]
            .filter(Boolean)
            .join(' | ')
        : '';
      console.log(`${String(i).padStart(3)}  ${s.text.trim()}${shows ? `\n       ↳ ${shows}` : ''}`);
    });
  }
  console.log(`\nFeatures: ${briefing.mapFeatures.map((f) => `${f.featureId}${f.overlays.length ? ` [${f.overlays.join(',')}]` : ''}`).join(', ')}`);
  process.exit(0);
}

if (flags.has('--extract')) {
  if (existsSync(paths.staging)) {
    console.error(`✗ ${paths.staging} exists; move it aside first`);
    process.exit(1);
  }
  const archivalIds = new Set(existsSync(paths.archival) ? readJson<Exhibit[]>(paths.archival).map((x) => x.exhibitId) : []);
  const beats: StagingFile['beats'] = {};
  for (const node of Object.values(briefing.nodes)) if (node.beats) beats[node.nodeId] = node.beats;
  writeJson(paths.staging, { briefingId: id, places: {}, exhibits: (briefing.exhibits ?? []).filter((x) => !archivalIds.has(x.exhibitId)), ...(briefing.weather && { weather: briefing.weather }), beats } satisfies StagingFile);
  console.log(`✓ wrote ${paths.staging}`);
  process.exit(0);
}

// Merge
if (!existsSync(paths.staging)) {
  console.error(`✗ no ${paths.staging}; write one (see the stage-briefing skill) or run --extract on a staged briefing`);
  process.exit(1);
}
const staging = readJson<StagingFile>(paths.staging);
const archival = existsSync(paths.archival) ? readJson<Exhibit[]>(paths.archival) : [];
const problems: string[] = [];
if (staging.briefingId !== id) problems.push(`staging.json is for "${staging.briefingId}", not "${id}"`);

const places = staging.places ?? {};
const expand = (ref: StagedRef, at: string): MapRef => {
  if (typeof ref !== 'string') return ref;
  const p = places[ref.slice(1)];
  if (!p) {
    problems.push(`${at}: unknown place "${ref}" (add it to staging.json "places")`);
    return { lat: 0, lon: 0, label: ref };
  }
  return { lat: p.lat, lon: p.lon, label: p.label };
};

const expandGesture = ({ refs, flows, then, ...rest }: StagedGesture, at: string): Gesture => ({
  ...rest,
  refs: refs.map((r, j) => expand(r, `${at}.refs[${j}]`)),
  ...(flows && { flows: flows.map((flow, j) => flow.map((r, k) => expand(r, `${at}.flows[${j}][${k}]`))) }),
  ...(then && { then: expandGesture(then, `${at}.then`) }),
});

const byId = new Map<string, Exhibit>();
for (const x of [...archival, ...staging.exhibits]) {
  if (byId.has(x.exhibitId)) problems.push(`exhibit "${x.exhibitId}" is defined twice (exhibits.json and staging.json)`);
  byId.set(x.exhibitId, x);
}

const used = new Set<string>();
const usedWeather = new Set<string>();
for (const [nodeId, beats] of Object.entries(staging.beats)) {
  const node = briefing.nodes[nodeId];
  if (!node) {
    problems.push(`beats.${nodeId}: no such node`);
    continue;
  }
  const count = splitSentences(node.transcript).length;
  if (beats.length !== count) problems.push(`beats.${nodeId}: ${beats.length} beats for ${count} sentences (run --sentences)`);
  node.beats = beats.map((b, i) => {
    if (b.exhibit) used.add(b.exhibit.exhibitId);
    b.underlay?.forEach((u) => used.add(u));
    if (b.weather) usedWeather.add(b.weather.weatherId);
    const at = `beats.${nodeId}[${i}].gesture`;
    return {
      ...b,
      ...(b.gesture && { gesture: expandGesture(b.gesture, at) }),
    } as SentenceBeat;
  });
}
for (const node of Object.values(briefing.nodes)) if (!(node.nodeId in staging.beats)) delete node.beats;
// An exhibit shown only by a replay shot is shown too (the validator counts it), so it is kept.
if (existsSync(paths.replay))
  for (const sc of readJson<{ replay?: { scenes?: { shots?: { exhibit?: string }[] }[] } }>(paths.replay).replay?.scenes ?? [])
    for (const sh of sc.shots ?? []) if (sh.exhibit) used.add(sh.exhibit);

// An archive agent's working `note` on an exhibit (which of several briefings may show it) stays in research/.
const exhibits = [...byId.values()].filter((x) => used.has(x.exhibitId)).map((x) => { const { note: _note, ...rest } = x as Exhibit & { note?: string }; return rest as Exhibit; });
const unused = archival.filter((x) => !used.has(x.exhibitId)).map((x) => x.exhibitId);
if (unused.length) console.warn(`! archival exhibits no beat shows (left out): ${unused.join(', ')}`);
const weather = (staging.weather ?? []).filter((w) => usedWeather.has(w.weatherId));
const idle = (staging.weather ?? []).filter((w) => !usedWeather.has(w.weatherId)).map((w) => w.weatherId);
if (idle.length) console.warn(`! weather pictures no beat shows (left out): ${idle.join(', ')}`);

// Portraits and flag: generated like beats, so a missing file clears them.
const portraits = existsSync(paths.portraits) ? readJson<PortraitsFile>(paths.portraits) : null;
const cites: { what: string; sourceIds: string[] }[] = [
  ...exhibits.map((x) => ({ what: `exhibit "${x.exhibitId}"`, sourceIds: x.sourceIds })),
  ...weather.map((w) => ({ what: `weather "${w.weatherId}"`, sourceIds: w.sourceIds ?? [] })),
];
delete briefing.commander;
delete briefing.flag;
for (const a of briefing.advisors) delete a.portrait;
for (const n of Object.values(briefing.nodes)) if (n.records) delete n.records.portrait;
if (portraits) {
  for (const [nodeId, p] of Object.entries(portraits.records ?? {})) {
    const n = briefing.nodes[nodeId];
    if (!n?.records) problems.push(`portraits.json records.${nodeId}: no such node, or it records nobody`);
    else {
      n.records.portrait = p;
      cites.push({ what: `${nodeId} recorded person's portrait`, sourceIds: p.sourceIds ?? [] });
      if (!existsSync(resolve(ROOT, 'public', p.image.file))) problems.push(`portraits.json: public/${p.image.file} does not exist`);
    }
  }
  if (portraits.briefingId !== id) problems.push(`portraits.json is for "${portraits.briefingId}", not "${id}"`);
  if (portraits.commander) {
    briefing.commander = portraits.commander;
    cites.push({ what: 'commander', sourceIds: portraits.commander.sourceIds ?? [] });
    if (portraits.commander.portrait) cites.push({ what: 'commander portrait', sourceIds: portraits.commander.portrait.sourceIds ?? [] });
  }
  if (portraits.flag) {
    briefing.flag = portraits.flag;
    cites.push({ what: 'flag', sourceIds: portraits.flag.sourceIds ?? [] });
  }
  for (const [role, p] of Object.entries(portraits.advisors ?? {})) {
    const a = briefing.advisors.find((x) => x.role === role);
    if (!a) problems.push(`portraits.json advisors.${role}: no such advisor`);
    else {
      a.portrait = p;
      cites.push({ what: `${role} portrait`, sourceIds: p.sourceIds ?? [] });
    }
  }
  for (const f of [portraits.commander?.portrait?.image, portraits.flag?.image, ...Object.values(portraits.advisors ?? {}).map((p) => p.image)])
    if (f && !existsSync(resolve(ROOT, 'public', f.file))) problems.push(`portraits.json: public/${f.file} does not exist`);
}

const dossier = existsSync(paths.dossier) ? validateDossier(readJson<unknown>(paths.dossier)) : null;

// The replay: generated like beats, so a missing file clears it.
delete briefing.replay;
if (existsSync(paths.replay)) {
  const file = readJson<ReplayFile>(paths.replay);
  if (file.briefingId !== id) problems.push(`replay.json is for "${file.briefingId}", not "${id}"`);
  const spots = file.places ?? {};
  const usable = new Map(dossier?.ok ? usableClaims(dossier.dossier).map((c) => [c.claimId, c]) : []);
  const every = new Set(dossier?.ok ? dossier.dossier.claims.map((c) => c.claimId) : []);
  const POINT_KEYS = new Set(['position', 'to', 'from', 'at', 'center']);
  const LIST_KEYS = new Set(['via', 'front', 'points', 'path', 'lowWater', 'highWater']);
  const spot = (v: unknown, at: string): unknown => {
    if (typeof v !== 'string') return v;
    const p = v.startsWith('@') ? spots[v.slice(1)] : undefined;
    if (!p) {
      problems.push(`${at}: unknown place "${v}" (add it to replay.json "places")`);
      return { lat: 0, lon: 0 };
    }
    return { lat: p.lat, lon: p.lon };
  };
  const build = (v: unknown, at: string): unknown => {
    if (Array.isArray(v)) return v.map((x, i) => build(x, `${at}[${i}]`));
    if (!v || typeof v !== 'object') return v;
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) {
      if (k === 'claims') continue;
      if (POINT_KEYS.has(k)) o[k] = build(spot(x, `${at}.${k}`), `${at}.${k}`);
      else if (LIST_KEYS.has(k) && Array.isArray(x)) o[k] = x.map((p, i) => build(spot(p, `${at}.${k}[${i}]`), `${at}.${k}[${i}]`));
      else if (k === 'paths' && Array.isArray(x)) o[k] = x.map((line, i) => (Array.isArray(line) ? line.map((p, j) => build(spot(p, `${at}.paths[${i}][${j}]`), `${at}.paths[${i}][${j}]`)) : line));
      else o[k] = build(x, `${at}.${k}`);
    }
    const claims = (v as { claims?: unknown }).claims;
    if (claims !== undefined) {
      const from = new Set<string>(Array.isArray(o.sourceIds) ? (o.sourceIds as string[]) : []);
      if (!Array.isArray(claims) || claims.length === 0) problems.push(`${at}.claims: list the dossier claims it rests on`);
      else
        for (const c of claims) {
          const claim = usable.get(String(c));
          if (!claim) problems.push(`${at}.claims: "${String(c)}" is ${every.has(String(c)) ? 'not usable (CUT, an unverified HIGH claim, or too weakly sourced)' : 'not in the dossier'}`);
          else for (const e of claim.evidence) from.add(e.sourceId);
        }
      o.sourceIds = [...from];
    }
    return o;
  };
  briefing.replay = build(file.replay, 'replay') as Replay;
  const r = briefing.replay;
  // Each act and shot on the calendar, read from its heading wherever the author has not set it (scripts/lib/when.ts).
  if (r) {
    const battles = readJson<{ battleId: string; date: string }[]>(resolve(ROOT, 'public/corpus/manifest.json'));
    const year = Number(/^-?\d+/.exec(battles.find((x) => x.battleId === briefing.battleId)?.date ?? '')?.[0] ?? NaN);
    let lastYear = year;
    let notBefore: number | undefined;
    for (const sc of r.scenes ?? []) {
      if (!sc.span && Number.isFinite(lastYear)) {
        const span = parseWhen(sc.when, { year: lastYear, notBefore });
        if (span) sc.span = span;
      }
      if (sc.span) {
        notBefore = spanSeconds(sc.span.from);
        lastYear = Number(/^-?\d+/.exec(sc.span.to)![0]);
      }
      for (const sh of sc.shots ?? []) {
        if (sh.span) continue;
        // A clock is a moment; failing that the shot's own day, in the year its act begins in.
        if (sh.clock) sh.span = { from: sh.clock.local.slice(0, 16), to: sh.clock.local.slice(0, 16) };
        else if (sh.when && sc.span) {
          const span = parseWhen(sh.when, { year: Number(/^-?\d+/.exec(sc.span.from)![0]), notBefore: spanSeconds(sc.span.from) });
          if (span) sh.span = span;
        }
      }
    }
  }
  for (const [what, x] of [['replay.otherwise', r?.otherwise], ['replay.result', r?.result], ['replay.ground', r?.ground]] as const) if (x) cites.push({ what, sourceIds: x.sourceIds ?? [] });
  (r?.forces ?? []).forEach((f) => cites.push({ what: `replay force "${f.forceId}"`, sourceIds: f.sourceIds ?? [] }));
  (r?.works ?? []).forEach((w) => cites.push({ what: `replay work "${w.workId}"`, sourceIds: w.sourceIds ?? [] }));
  (r?.shores ?? []).forEach((x) => cites.push({ what: `replay shore "${x.shoreId}"`, sourceIds: x.sourceIds ?? [] }));
  (r?.sites ?? []).forEach((x) => cites.push({ what: `replay site "${x.siteId}"`, sourceIds: x.sourceIds ?? [] }));
  if (r?.reckoning) cites.push({ what: 'replay.reckoning', sourceIds: r.reckoning.sourceIds ?? [] });
  (r?.people ?? []).forEach((x) => cites.push({ what: `replay person "${x.personId}"`, sourceIds: [...(x.sourceIds ?? []), ...(x.portrait?.sourceIds ?? [])] }));
  (r?.scenes ?? []).forEach((sc, i) => (sc.shots ?? []).forEach((sh, j) => cites.push({ what: `replay scene ${i} shot ${j}`, sourceIds: sh.sourceIds ?? [] })));
}

// Sources the exhibits, portraits and replay cite come from the dossier, unchanged.
const listed = new Set(briefing.sources.map((s) => s.sourceId));
const dossierSources = new Map<string, Source>(dossier?.ok ? dossier.dossier.sources.map((s) => [s.sourceId, s]) : []);
for (const x of cites)
  for (const sid of x.sourceIds) {
    if (listed.has(sid)) continue;
    const s = dossierSources.get(sid);
    if (!s) {
      problems.push(`${x.what} cites "${sid}", which is in neither the briefing nor the dossier`);
      continue;
    }
    briefing.sources.push({ sourceId: s.sourceId, title: s.title, url: s.url, publisher: s.publisher, kind: s.kind });
    listed.add(sid);
  }

// An exhibit taken out may leave its source cited nowhere: drop such sources, as the validator requires.
const cited = new Set<string>();
const walk = (v: unknown): void => {
  if (Array.isArray(v)) return v.forEach(walk);
  if (v && typeof v === 'object')
    for (const [k, x] of Object.entries(v)) {
      if (k === 'sourceIds' && Array.isArray(x)) x.forEach((id) => cited.add(String(id)));
      else if (k !== 'sources') walk(x);
    }
};
walk({ ...briefing, exhibits, weather });
const dropped = briefing.sources.filter((s) => !cited.has(s.sourceId)).map((s) => s.sourceId);
if (dropped.length) {
  briefing.sources = briefing.sources.filter((s) => cited.has(s.sourceId));
  console.warn(`! sources no longer cited, removed from the briefing: ${dropped.join(', ')}`);
}

// Day, half-light or night where the commander sat: the project's reading of the sourced hour, kept in one table with its reason.
const lights = readJson<Record<string, { light?: FactionBriefing['setting']['light']; why: string } | undefined>>(resolve(ROOT, 'research/setting-light.json'));
delete briefing.setting.light;
if (lights[id]?.light) briefing.setting.light = lights[id].light;

// Rebuild with `exhibits` right after `mapFeatures`, keeping every other key where it was.
const out: Record<string, unknown> = {};
for (const [k, v] of Object.entries(briefing)) {
  if (k === 'exhibits' || k === 'weather' || k === 'commander' || k === 'flag' || k === 'replay') continue;
  out[k] = v;
  if (k === 'commanderTitle') {
    if (briefing.commander) out.commander = briefing.commander;
    if (briefing.flag) out.flag = briefing.flag;
  }
  if (k === 'mapFeatures' && exhibits.length) out.exhibits = exhibits;
  if (k === 'mapFeatures' && weather.length) out.weather = weather;
  if (k === 'decisionGate' && briefing.replay) out.replay = briefing.replay;
}

const result = validateFactionBriefing(out);
if (!result.ok) problems.push(...result.errors);
if (problems.length) {
  console.error(`✗ ${id}: not written\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
const beatCount = Object.values(staging.beats).reduce((n, b) => n + b.length, 0);
const nodes = Object.keys(briefing.nodes).length;
const staged = Object.keys(staging.beats).length;
const shots = briefing.replay?.scenes.reduce((n, sc) => n + sc.shots.length, 0) ?? 0;
const replayNote = briefing.replay ? `, replay of ${briefing.replay.scenes.length} scenes and ${shots} shots` : '';
if (flags.has('--check')) console.log(`✓ ${id}: valid (${beatCount} beats, ${exhibits.length} exhibits, ${weather.length} weather pictures${replayNote}); nothing written`);
else {
  writeJson(paths.briefing, out);
  const faces = briefing.advisors.filter((a) => a.portrait).length + (briefing.commander?.portrait ? 1 : 0);
  console.log(
    `✓ ${id}: ${beatCount} beats on ${staged} of ${nodes} nodes, ${exhibits.length} exhibits (${exhibits.filter((x) => x.provenance === 'ARCHIVAL').length} archival), ${weather.length} weather pictures, ${faces} of ${briefing.advisors.length + 1} portraits${briefing.flag ? ', flag' : ''}${replayNote}`,
  );
}
if (staged < nodes) console.warn(`! unstaged nodes: ${Object.keys(briefing.nodes).filter((n) => !(n in staging.beats)).join(', ')}`);
