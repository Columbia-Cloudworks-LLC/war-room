import {
  ADVICE_VERDICTS,
  ADVISOR_ROLES,
  ALLEGIANCES,
  DIAGRAM_SHAPES,
  EXHIBIT_KINDS,
  EXHIBIT_PROVENANCES,
  FEATURE_KINDS,
  WORK_KINDS,
  OBSTACLE_KINDS,
  WORK_STATES,
  WORK_BASES,
  BOMBARD_WEIGHTS,
  REPLAY_CONDITIONS,
  SURFACES,
  FORCE_KINDS,
  GESTURE_KINDS,
  INFERENCE_SOURCES,
  MOVE_LEGS,
  OVERLAY_TYPES,
  PLOT_CONFIDENCES,
  PLOT_VERDICTS,
  REPLAY_ENDS,
  REPLAY_EVENT_KINDS,
  REPLAY_FATES,
  REPLAY_FORMATIONS,
  REPLAY_LIGHTS,
  REPLAY_PACES,
  REPLAY_SEVERITIES,
  REPLAY_WEAPONS,
  SOURCE_KINDS,
  SPEAKER_GENDERS,
  THEATER_IDS,
  WEATHER_BASES,
  WEATHER_INTENSITIES,
  WEATHER_KINDS,
  type FactionBriefing,
  SITE_KINDS,
  KILLING_MEANS,
  PERSON_FATES,
} from '../types/briefing';
import { spanSeconds } from './timeline';
import { splitSentences } from './sentences';
import { isNum, isObj, isStr, oneOf, type Obj } from './guards';

/**
 * Runtime validation shared by the app (on load) and the offline compiler
 * (before writing). Dependency-free on purpose. Checks shape first, then the
 * referential rules a JSON Schema cannot express: every anchor resolves, every
 * trigger term is present in its transcript, every node is reachable, every
 * citation resolves and every listed source is cited. Staging is checked the
 * same way: one beat per sentence, every beat shows something, every place and
 * exhibit a beat names exists, and every exhibit and weather picture is used.
 */

export type ValidationResult =
  | { ok: true; briefing: FactionBriefing; errors: [] }
  | { ok: false; errors: string[] };


export function validateFactionBriefing(input: unknown): ValidationResult {
  const errors: string[] = [];
  const err = (m: string) => errors.push(m);

  const geo = (v: unknown, at: string) => {
    if (!isObj(v) || !isNum(v.lat) || !isNum(v.lon)) return err(`${at}: expected { lat, lon } numbers`);
    // A longitude may be written past 180 (164 W as 196), so that nothing on a polar sheet has to cross the 180th meridian.
    if (v.lat < -90 || v.lat > 90 || v.lon < -180 || v.lon >= 360) err(`${at}: lat/lon out of range`);
  };
  const str = (o: Obj, key: string, at: string) => {
    if (!isStr(o[key])) err(`${at}.${key}: expected non-empty string`);
  };

  // Sources come first so every later citation can be resolved against them.
  const sourceIds = new Set<string>();
  const citedIds = new Set<string>();
  const cite = (o: Obj, at: string) => {
    if (!Array.isArray(o.sourceIds) || o.sourceIds.length === 0) return err(`${at}.sourceIds: cite at least one source`);
    for (const id of o.sourceIds) {
      if (!isStr(id) || !sourceIds.has(id)) err(`${at}.sourceIds: unknown source "${String(id)}"`);
      else citedIds.add(id);
    }
    if (o.inference !== undefined) {
      if (!isObj(o.inference) || !oneOf(o.inference.by, INFERENCE_SOURCES)) err(`${at}.inference.by: expected one of ${INFERENCE_SOURCES.join(', ')}`);
      else if (!isStr(o.inference.note)) err(`${at}.inference.note: say whose reading it is or what it is inferred from`);
    }
  };

  const mapState = (m: unknown, at: string) => {
    if (!isObj(m)) return err(`${at}: expected an object`);
    geo(m.center, `${at}.center`);
    if (!isNum(m.zoom) || m.zoom <= 0) err(`${at}.zoom: expected a positive number`);
    if (!oneOf(m.overlayType, OVERLAY_TYPES)) err(`${at}.overlayType: invalid overlay`);
    geo(m.crosshairTarget, `${at}.crosshairTarget`);
    if (isObj(m.crosshairTarget)) str(m.crosshairTarget, 'label', `${at}.crosshairTarget`);
  };
  /** A field work's own fields, and the geometry its kind needs: on a WORKS plot or a replay's work. */
  const fieldwork = (w: Record<string, unknown>, g: Record<string, unknown>, at: string) => {
    if (!oneOf(w.kind, WORK_KINDS)) return err(`${at}.kind: expected one of ${WORK_KINDS.join(', ')}`);
    if (w.state !== undefined && !oneOf(w.state, WORK_STATES)) err(`${at}.state: expected one of ${WORK_STATES.join(', ')}`);
    if (!oneOf(w.basis, WORK_BASES)) err(`${at}.basis: expected one of ${WORK_BASES.join(', ')}`);
    if (w.basis === 'SURVEYED' && !isStr(w.tracedFrom)) err(`${at}.tracedFrom: a SURVEYED work names the map it was traced from`);
    if (w.basis !== 'SURVEYED' && w.tracedFrom !== undefined) err(`${at}.tracedFrom: only a SURVEYED work has one`);
    if (w.obstacle !== undefined && (w.kind !== 'OBSTACLES' || !oneOf(w.obstacle, OBSTACLE_KINDS))) err(`${at}.obstacle: only OBSTACLES take one, of ${OBSTACLE_KINDS.join(', ')}`);
    const bears = w.kind === 'CASEMATE' || w.kind === 'BATTERY' || w.kind === 'STRONGPOINT';
    for (const key of ['bearingDeg', 'arcDeg', 'rangeKm'])
      if (w[key] !== undefined) {
        if (!bears) err(`${at}.${key}: only a CASEMATE, BATTERY or STRONGPOINT says which way its guns bear`);
        else if (!isNum(w[key]) || (key === 'bearingDeg' ? (w[key] as number) < 0 || (w[key] as number) >= 360 : (w[key] as number) <= 0)) err(`${at}.${key}: expected ${key === 'bearingDeg' ? 'a compass bearing from 0 to under 360' : 'a positive number'}`);
      }
    if ((w.arcDeg !== undefined || w.rangeKm !== undefined) && w.bearingDeg === undefined) err(`${at}: an arc or a range needs a bearingDeg`);
    const linear = w.kind === 'TRENCH' || w.kind === 'COMMUNICATION' || w.kind === 'WIRE' || w.kind === 'WALL' || w.kind === 'DITCH' || w.kind === 'BANK';
    const either = w.kind === 'DUGOUTS' || w.kind === 'OBSTACLES' || w.kind === 'MINEFIELD' || w.kind === 'INUNDATION' || w.kind === 'DEVASTATION';
    const hasPath = g.path !== undefined;
    if (g.paths !== undefined) {
      if (w.kind !== 'HEDGEROW') err(`${at}.paths: only a HEDGEROW work is a net of lines`);
      else if (hasPath || g.position !== undefined) err(`${at}: give paths, or one path, not both, and no position`);
      else if (!Array.isArray(g.paths) || g.paths.length === 0) err(`${at}.paths: expected at least one line`);
      else
        g.paths.forEach((line, j) => {
          if (!Array.isArray(line) || line.length < 2) err(`${at}.paths[${j}]: a line needs at least two points`);
          else line.forEach((p, k) => geo(p, `${at}.paths[${j}][${k}]`));
        });
    } else if (linear || w.kind === 'HEDGEROW' || (either && hasPath)) {
      const least = w.kind === 'INUNDATION' || w.kind === 'DEVASTATION' ? 3 : 2;
      if (!Array.isArray(g.path) || g.path.length < least) err(`${at}: a ${String(w.kind)} needs a path of at least ${least} points`);
      else g.path.forEach((p, j) => geo(p, `${at}.path[${j}]`));
      if (g.position !== undefined) err(`${at}: a work drawn along a path takes no position`);
      if (g.radiusKm !== undefined) err(`${at}.radiusKm: a work drawn along a path takes no radius`);
    } else {
      if (hasPath) err(`${at}: a ${String(w.kind)} takes a position, not a path`);
      geo(g.position, `${at}.position`);
      const area = w.kind === 'CRATERS' || w.kind === 'RUINS' || w.kind === 'OBSTACLES' || w.kind === 'MINEFIELD' || w.kind === 'INUNDATION' || w.kind === 'DEVASTATION';
      if (area && (!isNum(g.radiusKm) || g.radiusKm <= 0)) err(`${at}.radiusKm: ${String(w.kind)} at a position needs a positive radius`);
      if (!area && w.kind === 'STRONGPOINT' ? g.radiusKm !== undefined && (!isNum(g.radiusKm) || g.radiusKm <= 0) : !area && g.radiusKm !== undefined) err(`${at}.radiusKm: only an area work (or a STRONGPOINT's perimeter) takes a radius`);
    }
  };
  /** A tidal shore: its two lines, and how they are known. */
  const shore = (v: unknown, at: string, ids: Set<string>) => {
    if (!isObj(v)) return err(`${at}: expected an object`);
    cite(v, at);
    if (!isStr(v.shoreId)) err(`${at}.shoreId: expected non-empty string`);
    else if (ids.has(v.shoreId)) err(`${at}.shoreId: duplicate "${v.shoreId}"`);
    else ids.add(v.shoreId);
    if (v.label !== undefined) str(v, 'label', at);
    for (const key of ['lowWater', 'highWater']) {
      const line = v[key];
      if (!Array.isArray(line) || line.length < 2) err(`${at}.${key}: expected a line of at least two points`);
      else line.forEach((p, j) => geo(p, `${at}.${key}[${j}]`));
    }
    if (!oneOf(v.basis, WORK_BASES)) err(`${at}.basis: expected one of ${WORK_BASES.join(', ')}`);
    if (v.basis === 'SURVEYED' && !isStr(v.tracedFrom)) err(`${at}.tracedFrom: a SURVEYED shore names the chart it was traced from`);
    if (v.basis !== 'SURVEYED' && v.tracedFrom !== undefined) err(`${at}.tracedFrom: only a SURVEYED shore has one`);
  };
  const tide = (v: unknown, at: string) => {
    if (!isNum(v) || v < 0 || v > 1) err(`${at}: expected the tide as a number from 0 (low water) to 1 (high water)`);
  };
  /** Shape of one map feature; registers its id in `ids` and rejects duplicates. */
  const feature = (f: unknown, at: string, ids: Set<string>) => {
    if (!isObj(f)) return err(`${at}: expected an object`);
    cite(f, at);
    if (!isStr(f.featureId)) err(`${at}.featureId: expected non-empty string`);
    else if (ids.has(f.featureId)) err(`${at}.featureId: duplicate "${f.featureId}"`);
    else ids.add(f.featureId);
    str(f, 'label', at);
    if (!oneOf(f.kind, FEATURE_KINDS)) err(`${at}.kind: invalid kind`);
    if (!oneOf(f.allegiance, ALLEGIANCES)) err(`${at}.allegiance: invalid allegiance`);
    if (!oneOf(f.confidence, PLOT_CONFIDENCES)) err(`${at}.confidence: invalid confidence`);
    if (!Array.isArray(f.overlays) || !f.overlays.every((o) => oneOf(o, OVERLAY_TYPES))) err(`${at}.overlays: expected OverlayType[]`);
    if (f.work !== undefined && f.kind !== 'WORKS') err(`${at}.work: only a WORKS feature has one`);
    if (f.kind === 'WORKS') {
      if (!isObj(f.work)) err(`${at}.work: a WORKS feature says what work it is`);
      else fieldwork(f.work, f, `${at}.work`);
    } else if (f.kind === 'ROUTE' || f.kind === 'FRONT') {
      if (!Array.isArray(f.path) || f.path.length < 2) err(`${at}.path: ${String(f.kind)} needs at least two points`);
      else f.path.forEach((p, j) => geo(p, `${at}.path[${j}]`));
    } else {
      geo(f.position, `${at}.position`);
      if ((f.kind === 'ZONE' || f.kind === 'HERD') && (!isNum(f.radiusKm) || f.radiusKm <= 0)) err(`${at}.radiusKm: ${String(f.kind)} needs a positive radius`);
    }
    if (f.headcount !== undefined && (f.kind !== 'HERD' || !isNum(f.headcount) || f.headcount < 1 || !Number.isInteger(f.headcount)))
      err(`${at}.headcount: only a HERD takes a headcount (a positive whole number)`);
  };

  /** An archive image as stored under public/ (exhibits, portraits, flags). */
  const archiveImage = (img: unknown, at: string, allowSvg = false, needsPage = true) => {
    if (!isObj(img)) return err(`${at}: expected an image`);
    const ext = allowSvg ? /\.(jpe?g|png|webp|gif|svg)$/i : /\.(jpe?g|png|webp|gif)$/i;
    if (!isStr(img.file) || !/^[\w][\w./-]*$/.test(img.file) || !ext.test(img.file) || img.file.includes('..'))
      err(`${at}.file: expected a path under public/, e.g. exhibits/battle/name.jpg`);
    for (const k of ['width', 'height']) if (!isNum(img[k]) || (img[k] as number) <= 0) err(`${at}.${k}: expected a positive number`);
    for (const k of ['credit', 'license']) str(img, k, at);
    if ((needsPage || img.pageUrl !== undefined) && (!isStr(img.pageUrl) || !/^https?:\/\/\S+$/.test(img.pageUrl))) err(`${at}.pageUrl: expected an http(s) URL`);
  };
  const portrait = (v: unknown, at: string) => {
    if (v === undefined) return;
    if (!isObj(v)) return err(`${at}: expected an object`);
    const generated = v.generated !== undefined;
    archiveImage(v.image, `${at}.image`, false, !generated);
    str(v, 'dated', at);
    if (v.identification !== undefined) str(v, 'identification', at);
    if (generated) {
      if (!isObj(v.generated)) err(`${at}.generated: expected { model, basis }`);
      else for (const k of ['model', 'basis']) str(v.generated, k, `${at}.generated`);
    }
    if (v.crop !== undefined) {
      const c = v.crop;
      const img = isObj(v.image) ? v.image : {};
      if (!isObj(c) || ![c.x, c.y, c.w, c.h].every(isNum)) err(`${at}.crop: expected { x, y, w, h } fractions`);
      else {
        const [x, y, w, h] = [c.x, c.y, c.w, c.h] as [number, number, number, number];
        if (x < 0 || y < 0 || w <= 0 || h <= 0 || x + w > 1.001 || y + h > 1.001) err(`${at}.crop: must lie inside the image (fractions 0 to 1)`);
        if (isNum(img.width) && isNum(img.height)) {
          const ratio = (w * img.width) / (h * img.height);
          if (Math.abs(ratio - 0.8) > 0.05) err(`${at}.crop: ${ratio.toFixed(2)} wide to 1 high in pixels; make it 0.8 (4:5)`);
        }
      }
    }
    cite(v, at);
  };

  if (!isObj(input)) return { ok: false, errors: ['briefing: expected an object'] };
  const b = input;

  if (!Array.isArray(b.sources) || b.sources.length === 0) err('briefing.sources: expected a non-empty array');
  else
    b.sources.forEach((src, i) => {
      const at = `sources[${i}]`;
      if (!isObj(src)) return err(`${at}: expected an object`);
      if (!isStr(src.sourceId)) err(`${at}.sourceId: expected non-empty string`);
      else if (sourceIds.has(src.sourceId)) err(`${at}.sourceId: duplicate "${src.sourceId}"`);
      else sourceIds.add(src.sourceId);
      for (const k of ['title', 'publisher']) str(src, k, at);
      if (!isStr(src.url) || !/^https?:\/\/\S+$/.test(src.url)) err(`${at}.url: expected an http(s) URL`);
      if (!oneOf(src.kind, SOURCE_KINDS)) err(`${at}.kind: expected one of ${SOURCE_KINDS.join(', ')}`);
    });

  if (b.legend !== undefined && !isStr(b.legend)) err('briefing.legend: say in a sentence whose telling this is and that it is not a record');
  if (b.notice !== undefined && !isStr(b.notice)) err('briefing.notice: expected a few sentences shown before the briefing');
  if (b.otherSide !== undefined && !isStr(b.otherSide)) err('briefing.otherSide: expected a name for the party plotted as ENEMY, e.g. "The Norwegian party"');
  for (const k of ['briefingId', 'battleId', 'factionName', 'commanderTitle', 'eraSkinId', 'rootNodeId', 'editorialNote']) {
    str(b, k, 'briefing');
  }
  if (!oneOf(b.theaterId, THEATER_IDS)) err(`briefing.theaterId: expected one of ${THEATER_IDS.join(', ')}`);
  if (!Array.isArray(b.accentPool) || !b.accentPool.every(isStr)) err('briefing.accentPool: expected string[]');
  if (isObj(b.setting)) {
    for (const k of ['location', 'localTime', 'dateLabel']) str(b.setting, k, 'briefing.setting');
    if (b.setting.light !== undefined && !oneOf(b.setting.light, REPLAY_LIGHTS)) err(`briefing.setting.light: expected one of ${REPLAY_LIGHTS.join(', ')}`);
  }
  else err('briefing.setting: expected an object');

  // Advisors
  const advisorRoles = new Set<string>();
  /** Roles whose "advisor" is a document read aloud: their nodes say whom each passage records. */
  const documentRoles = new Set<string>();
  if (!Array.isArray(b.advisors) || b.advisors.length === 0) err('briefing.advisors: expected a non-empty array');
  else
    b.advisors.forEach((a, i) => {
      const at = `advisors[${i}]`;
      if (!isObj(a)) return err(`${at}: expected an object`);
      if (!oneOf(a.role, ADVISOR_ROLES)) err(`${at}.role: invalid role`);
      else if (advisorRoles.has(a.role as string)) err(`${at}.role: duplicate advisor for ${String(a.role)}`);
      else advisorRoles.add(a.role as string);
      // A document read aloud has a name and a description, and no rank.
      for (const k of a.document === true ? ['name', 'post'] : ['rank', 'name', 'post']) str(a, k, at);
      if (a.document === true && typeof a.rank !== 'string') err(`${at}.rank: expected a string (empty for a document)`);
      if (!isObj(a.speaker)) err(`${at}.speaker: expected { gender, accent, age }`);
      else {
        if (!oneOf(a.speaker.gender, SPEAKER_GENDERS)) err(`${at}.speaker.gender: expected one of ${SPEAKER_GENDERS.join(', ')}`);
        if (!isStr(a.speaker.accent) || !/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(a.speaker.accent))
          err(`${at}.speaker.accent: expected a BCP-47 tag such as en-GB or en-GB-scotland`);
        const age = a.speaker.age;
        if (typeof age !== 'number' || !Number.isInteger(age) || age < 10 || age > 100) err(`${at}.speaker.age: expected whole years, 10 to 100`);
        if (a.speaker.assumed !== undefined && typeof a.speaker.assumed !== 'boolean') err(`${at}.speaker.assumed: expected true or false`);
      }
      if (a.document !== undefined && typeof a.document !== 'boolean') err(`${at}.document: expected true or false`);
      if (a.document === true && isStr(a.role)) documentRoles.add(a.role);
      cite(a, at);
      portrait(a.portrait, `${at}.portrait`);
    });

  if (b.commander !== undefined) {
    const c = b.commander;
    if (!isObj(c)) err('briefing.commander: expected an object');
    else {
      for (const k of ['rank', 'name']) str(c, k, 'briefing.commander');
      cite(c, 'briefing.commander');
      portrait(c.portrait, 'briefing.commander.portrait');
    }
  }
  if (b.flag !== undefined) {
    const f = b.flag;
    if (!isObj(f)) err('briefing.flag: expected an object');
    else {
      str(f, 'name', 'briefing.flag');
      archiveImage(f.image, 'briefing.flag.image', true);
      cite(f, 'briefing.flag');
    }
  }

  // Nodes
  const nodes = isObj(b.nodes) ? b.nodes : null;
  if (!nodes || Object.keys(nodes).length === 0) err('briefing.nodes: expected a non-empty map');
  const nodeIds = new Set(nodes ? Object.keys(nodes) : []);
  const anchorIds = new Set<string>();
  const edges = new Map<string, string[]>();

  if (nodes) {
    for (const [key, n] of Object.entries(nodes)) {
      const at = `nodes.${key}`;
      if (!isObj(n)) {
        err(`${at}: expected an object`);
        continue;
      }
      if (n.nodeId !== key) err(`${at}.nodeId: must equal its map key`);
      cite(n, at);
      for (const k of ['title', 'summaryText', 'transcript']) str(n, k, at);
      if (!oneOf(n.advisorRole, ADVISOR_ROLES)) err(`${at}.advisorRole: invalid role`);
      else if (!advisorRoles.has(n.advisorRole as string)) err(`${at}.advisorRole: no advisor defined for ${String(n.advisorRole)}`);
      const ofDocument = documentRoles.has(n.advisorRole as string);
      if (n.records === undefined) {
        if (ofDocument) err(`${at}.records: a document's node says whose words the passage records`);
      } else if (!ofDocument) err(`${at}.records: only a node of a document advisor records someone`);
      else if (!isObj(n.records)) err(`${at}.records: expected { rank, name, post }`);
      else {
        cite(n.records, `${at}.records`);
        for (const k of ['name', 'post']) str(n.records, k, `${at}.records`);
        if (typeof n.records.rank !== 'string') err(`${at}.records.rank: expected a string (may be empty)`);
        portrait(n.records.portrait, `${at}.records.portrait`);
      }

      if (key === b.rootNodeId) {
        if (n.parentId !== null) err(`${at}.parentId: root node must have parentId null`);
      } else if (!isStr(n.parentId) || !nodeIds.has(n.parentId)) {
        err(`${at}.parentId: must reference an existing node`);
      }

      mapState(n.mapState, `${at}.mapState`);

      if (n.inferred !== undefined) {
        const count = isStr(n.transcript) ? splitSentences(n.transcript).length : 0;
        if (!Array.isArray(n.inferred)) err(`${at}.inferred: expected an array`);
        else
          n.inferred.forEach((m, i) => {
            if (!isObj(m) || !oneOf(m.by, INFERENCE_SOURCES)) return err(`${at}.inferred[${i}].by: expected one of ${INFERENCE_SOURCES.join(', ')}`);
            if (typeof m.sentence !== 'number' || !Number.isInteger(m.sentence) || m.sentence < 0 || m.sentence >= count)
              err(`${at}.inferred[${i}].sentence: no such sentence (the transcript has ${count})`);
          });
      }

      const out: string[] = [];
      if (!Array.isArray(n.keywordAnchors)) err(`${at}.keywordAnchors: expected an array`);
      else
        n.keywordAnchors.forEach((a, i) => {
          const aat = `${at}.keywordAnchors[${i}]`;
          if (!isObj(a)) return err(`${aat}: expected an object`);
          if (!isStr(a.anchorId)) err(`${aat}.anchorId: expected non-empty string`);
          else if (anchorIds.has(a.anchorId)) err(`${aat}.anchorId: duplicate "${a.anchorId}"`);
          else anchorIds.add(a.anchorId);

          if (!isStr(a.triggerTerm)) err(`${aat}.triggerTerm: expected non-empty string`);
          else if (isStr(n.transcript) && !n.transcript.includes(a.triggerTerm))
            err(`${aat}.triggerTerm: "${a.triggerTerm}" does not appear verbatim in the transcript`);

          if (!isStr(a.targetNodeId) || !nodeIds.has(a.targetNodeId)) err(`${aat}.targetNodeId: unknown node`);
          else {
            if (a.targetNodeId === key) err(`${aat}.targetNodeId: anchor points at its own node`);
            out.push(a.targetNodeId);
            const target = nodes[a.targetNodeId];
            if (isObj(target) && target.advisorRole !== a.targetAdvisorRole)
              err(`${aat}.targetAdvisorRole: is ${String(a.targetAdvisorRole)} but target node belongs to ${String(target.advisorRole)}`);
          }
        });
      edges.set(key, out);
    }

    if (isStr(b.rootNodeId) && !nodeIds.has(b.rootNodeId)) err('briefing.rootNodeId: unknown node');
    else if (isStr(b.rootNodeId)) {
      const seen = new Set<string>([b.rootNodeId]);
      const queue = [b.rootNodeId];
      while (queue.length) for (const next of edges.get(queue.shift()!) ?? []) if (!seen.has(next)) (seen.add(next), queue.push(next));
      for (const id of nodeIds) if (!seen.has(id)) err(`nodes.${id}: unreachable from the root via keyword anchors`);
    }
  }

  // Map features
  const featureIds = new Set<string>();
  if (!Array.isArray(b.mapFeatures)) err('briefing.mapFeatures: expected an array');
  else b.mapFeatures.forEach((f, i) => feature(f, `mapFeatures[${i}]`, featureIds));
  if (b.shores !== undefined) {
    const shoreIds = new Set<string>();
    if (!Array.isArray(b.shores) || b.shores.length === 0) err('briefing.shores: expected at least one shore (omit it rather than leave it empty)');
    else
      b.shores.forEach((x, i) => {
        shore(x, `shores[${i}]`, shoreIds);
        if (!isObj(x)) return;
        tide(x.tide, `shores[${i}].tide`);
        if (!Array.isArray(x.overlays) || !x.overlays.every((o) => oneOf(o, OVERLAY_TYPES))) err(`shores[${i}].overlays: expected OverlayType[]`);
      });
  }
  const featureKinds = new Map<string, unknown>();
  if (Array.isArray(b.mapFeatures)) for (const f of b.mapFeatures) if (isObj(f) && isStr(f.featureId)) featureKinds.set(f.featureId, f.kind);

  // Exhibits
  type ExhibitInfo = { highlightable: number; georeferenced: boolean };
  const exhibits = new Map<string, ExhibitInfo>();
  const usedExhibits = new Set<string>();
  if (b.exhibits !== undefined) {
    if (!Array.isArray(b.exhibits)) err('briefing.exhibits: expected an array');
    else
      b.exhibits.forEach((x, i) => {
        const at = `exhibits[${i}]`;
        if (!isObj(x)) return err(`${at}: expected an object`);
        cite(x, at);
        for (const k of ['title', 'caption']) str(x, k, at);
        if (!oneOf(x.kind, EXHIBIT_KINDS)) err(`${at}.kind: expected one of ${EXHIBIT_KINDS.join(', ')}`);
        if (!oneOf(x.provenance, EXHIBIT_PROVENANCES)) err(`${at}.provenance: expected one of ${EXHIBIT_PROVENANCES.join(', ')}`);
        const info: ExhibitInfo = { highlightable: 0, georeferenced: false };

        if (x.provenance === 'ARCHIVAL') {
          if (x.sketch !== undefined) err(`${at}.sketch: an ARCHIVAL exhibit is shown as it is, not redrawn`);
          str(x, 'dated', at);
          if (typeof x.afterTheFact !== 'boolean') err(`${at}.afterTheFact: expected boolean (was it made after the decision moment?)`);
          if (!isObj(x.image)) err(`${at}.image: an ARCHIVAL exhibit needs an image`);
          else archiveImage(x.image, `${at}.image`);
          if (x.georeference !== undefined) {
            const g = x.georeference;
            if (x.kind !== 'MAP') err(`${at}.georeference: only a MAP can be georeferenced`);
            const triple = (v: unknown) => Array.isArray(v) && v.length === 3 && v.every(isNum);
            if (!isObj(g) || !triple(g.lon) || !triple(g.lat)) err(`${at}.georeference: expected lon and lat as three numbers each`);
            else {
              if (!isNum(g.controlPoints) || g.controlPoints < 3) err(`${at}.georeference.controlPoints: an affine fit needs at least 3`);
              if (!isNum(g.rmsMetres) || g.rmsMetres < 0) err(`${at}.georeference.rmsMetres: expected a non-negative number`);
              if (g.polar !== undefined && (!isObj(g.polar) || !isNum(g.polar.up) || !triple(g.polar.x) || !triple(g.polar.y))) err(`${at}.georeference.polar: expected { up, x, y } with x and y as three numbers each`);
              if (g.neatline !== undefined) {
                const n = g.neatline;
                const img = isObj(x.image) ? x.image : {};
                if (!Array.isArray(n) || n.length !== 4 || !n.every(isNum)) err(`${at}.georeference.neatline: expected [x, y, width, height] in image pixels`);
                else {
                  const [nx, ny, nw, nh] = n as [number, number, number, number];
                  if (nw <= 0 || nh <= 0) err(`${at}.georeference.neatline: width and height must be positive`);
                  else if (nx < 0 || ny < 0 || (isNum(img.width) && nx + nw > img.width) || (isNum(img.height) && ny + nh > img.height)) err(`${at}.georeference.neatline: lies outside the image`);
                }
              }
              info.georeferenced = true;
            }
          }
        } else if (x.provenance === 'RECONSTRUCTION') {
          if (x.kind === 'PHOTOGRAPH' || x.kind === 'MAP') err(`${at}.kind: a ${String(x.kind)} must be ARCHIVAL; reconstructions are DOCUMENT or SKETCH`);
          for (const k of ['image', 'georeference', 'dated', 'afterTheFact']) if (x[k] !== undefined) err(`${at}.${k}: only ARCHIVAL exhibits take this`);
          const sk = x.sketch;
          if (!isObj(sk)) err(`${at}.sketch: a RECONSTRUCTION needs a sketch`);
          else if (sk.form === 'NOTE') {
            if (sk.heading !== undefined) str(sk, 'heading', `${at}.sketch`);
            if (!Array.isArray(sk.lines) || sk.lines.length === 0 || !sk.lines.every(isStr)) err(`${at}.sketch.lines: expected non-empty strings`);
            else info.highlightable = sk.lines.length;
          } else if (sk.form === 'TABLE') {
            const cols = Array.isArray(sk.columns) && sk.columns.length > 0 && sk.columns.every(isStr) ? sk.columns.length : 0;
            if (!cols) err(`${at}.sketch.columns: expected non-empty strings`);
            if (!Array.isArray(sk.rows) || sk.rows.length === 0) err(`${at}.sketch.rows: expected at least one row`);
            else {
              sk.rows.forEach((r, j) => {
                if (!Array.isArray(r) || r.length !== cols || !r.every((c) => typeof c === 'string')) err(`${at}.sketch.rows[${j}]: expected ${cols} strings`);
              });
              info.highlightable = sk.rows.length;
            }
          } else if (sk.form === 'DIAGRAM') {
            if (!Array.isArray(sk.marks) || sk.marks.length === 0) err(`${at}.sketch.marks: expected at least one mark`);
            else {
              sk.marks.forEach((m, j) => {
                const mat = `${at}.sketch.marks[${j}]`;
                if (!isObj(m)) return err(`${mat}: expected an object`);
                if (!oneOf(m.shape, DIAGRAM_SHAPES)) err(`${mat}.shape: expected one of ${DIAGRAM_SHAPES.join(', ')}`);
                const need = m.shape === 'POINT' ? 1 : m.shape === 'AREA' ? 3 : 2;
                if (!Array.isArray(m.points) || m.points.length < need || (m.shape === 'POINT' && m.points.length !== 1)) err(`${mat}.points: ${String(m.shape)} needs ${m.shape === 'POINT' ? 'exactly 1 point' : `at least ${need} points`}`);
                else m.points.forEach((p, k) => geo(p, `${mat}.points[${k}]`));
                if (m.label !== undefined) str(m, 'label', mat);
                if (m.allegiance !== undefined && !oneOf(m.allegiance, ALLEGIANCES)) err(`${mat}.allegiance: invalid allegiance`);
              });
              info.highlightable = sk.marks.length;
            }
          } else err(`${at}.sketch.form: expected NOTE, TABLE or DIAGRAM`);
        }

        if (!isStr(x.exhibitId)) err(`${at}.exhibitId: expected non-empty string`);
        else if (exhibits.has(x.exhibitId)) err(`${at}.exhibitId: duplicate "${x.exhibitId}"`);
        else exhibits.set(x.exhibitId, info);
      });
  }

  // Weather pictures
  const weather = new Map<string, number>();
  const usedWeather = new Set<string>();
  if (b.weather !== undefined) {
    if (!Array.isArray(b.weather)) err('briefing.weather: expected an array');
    else
      b.weather.forEach((w, i) => {
        const at = `weather[${i}]`;
        if (!isObj(w)) return err(`${at}: expected an object`);
        cite(w, at);
        str(w, 'title', at);
        if (!oneOf(w.basis, WEATHER_BASES)) err(`${at}.basis: expected one of ${WEATHER_BASES.join(', ')}`);
        if (!Array.isArray(w.frames) || w.frames.length === 0) err(`${at}.frames: expected at least one frame`);
        else {
          let systems = 0;
          w.frames.forEach((fr, j) => {
            const fat = `${at}.frames[${j}]`;
            if (!isObj(fr)) return err(`${fat}: expected an object`);
            str(fr, 'label', fat);
            if (!Array.isArray(fr.systems)) return err(`${fat}.systems: expected an array`);
            const ids = new Set<unknown>();
            fr.systems.forEach((s, k) => {
              const sat = `${fat}.systems[${k}]`;
              if (!isObj(s)) return err(`${sat}: expected an object`);
              systems++;
              if (!isStr(s.systemId)) err(`${sat}.systemId: expected non-empty string`);
              else if (ids.has(s.systemId)) err(`${sat}.systemId: "${s.systemId}" appears twice in one frame`);
              ids.add(s.systemId);
              if (!oneOf(s.kind, WEATHER_KINDS)) err(`${sat}.kind: expected one of ${WEATHER_KINDS.join(', ')}`);
              if (!oneOf(s.intensity, WEATHER_INTENSITIES)) err(`${sat}.intensity: expected one of ${WEATHER_INTENSITIES.join(', ')}`);
              const round = s.position !== undefined || s.radiusKm !== undefined;
              const along = s.path !== undefined || s.widthKm !== undefined;
              if (round === along) err(`${sat}: give either position and radiusKm, or path and widthKm`);
              else if (round) {
                geo(s.position, `${sat}.position`);
                if (!isNum(s.radiusKm) || s.radiusKm <= 0) err(`${sat}.radiusKm: expected a positive number`);
              } else {
                if (!Array.isArray(s.path) || s.path.length < 2) err(`${sat}.path: needs at least two points`);
                else s.path.forEach((p, m) => geo(p, `${sat}.path[${m}]`));
                if (!isNum(s.widthKm) || s.widthKm <= 0) err(`${sat}.widthKm: expected a positive number`);
              }
              if (s.headingDeg !== undefined && (!isNum(s.headingDeg) || s.headingDeg < 0 || s.headingDeg >= 360)) err(`${sat}.headingDeg: expected a bearing from 0 up to 360`);
              if (s.label !== undefined) str(s, 'label', sat);
            });
          });
          if (systems === 0) err(`${at}.frames: no frame has any weather in it`);
        }
        if (!isStr(w.weatherId)) err(`${at}.weatherId: expected non-empty string`);
        else if (weather.has(w.weatherId)) err(`${at}.weatherId: duplicate "${w.weatherId}"`);
        else weather.set(w.weatherId, Array.isArray(w.frames) ? w.frames.length : 0);
      });
  }

  // Beats: checked after features and exhibits so every reference can be resolved.
  if (nodes && Array.isArray(b.mapFeatures)) {
    const features = new Map<string, Obj>();
    for (const f of b.mapFeatures) if (isObj(f) && isStr(f.featureId)) features.set(f.featureId, f);

    for (const [key, n] of Object.entries(nodes)) {
      if (!isObj(n) || n.beats === undefined) continue;
      const at = `nodes.${key}.beats`;
      if (!Array.isArray(n.beats)) {
        err(`${at}: expected an array`);
        continue;
      }
      const sentences = isStr(n.transcript) ? splitSentences(n.transcript) : [];
      if (n.beats.length !== sentences.length) err(`${at}: ${n.beats.length} beats for ${sentences.length} sentences; there must be exactly one per sentence`);
      const overlay = isObj(n.mapState) ? n.mapState.overlayType : undefined;
      /** A feature a beat names must exist and be on the chart while this node is up. */
      const shown = (id: unknown, bat: string): Obj | undefined => {
        const f = isStr(id) ? features.get(id) : undefined;
        if (!f) return void err(`${bat}: unknown map feature "${String(id)}"`);
        const on = Array.isArray(f.overlays) ? f.overlays : [];
        if (on.length > 0 && !on.includes(overlay)) return void err(`${bat}: feature "${String(id)}" is not on this node's overlay (${String(overlay)})`);
        return f;
      };

      n.beats.forEach((beat, i) => {
        const bat = `${at}[${i}]`;
        if (!isObj(beat)) return err(`${bat}: expected an object`);
        let shows = false;

        if (beat.focus !== undefined) {
          if (!Array.isArray(beat.focus) || beat.focus.length === 0) err(`${bat}.focus: expected feature ids (omit it rather than leave it empty)`);
          else {
            beat.focus.forEach((id) => shown(id, `${bat}.focus`));
            shows = true;
          }
        }

        /** One gesture, then whatever it says comes `then`. */
        const checkGesture = (g: unknown, gat: string, depth: number): void => {
          if (!isObj(g)) return void err(`${gat}: expected an object`);
          if (!oneOf(g.kind, GESTURE_KINDS)) err(`${gat}.kind: expected one of ${GESTURE_KINDS.join(', ')}`);
          let lineRefs = 0;
          const checkRef = (r: unknown, rat: string) => {
            if (!isObj(r)) return err(`${rat}: expected { featureId } or { lat, lon, label }`);
            if (r.featureId !== undefined) {
              const f = shown(r.featureId, rat);
              if (f && Array.isArray(f.path)) lineRefs++;
            } else {
              geo(r, rat);
              str(r, 'label', rat);
            }
          };
          if (g.kind === 'MIGRATE') {
            if (!Array.isArray(g.flows) || g.flows.length === 0) err(`${gat}.flows: MIGRATE needs at least one flow`);
            else
              g.flows.forEach((flow, j) => {
                if (!Array.isArray(flow) || flow.length < 2) return err(`${gat}.flows[${j}]: a flow needs a start and an end`);
                flow.forEach((r, k) => checkRef(r, `${gat}.flows[${j}][${k}]`));
              });
            if (!Array.isArray(g.refs)) err(`${gat}.refs: expected an array (it may be empty for MIGRATE)`);
            else g.refs.forEach((r, j) => checkRef(r, `${gat}.refs[${j}]`));
          } else if (g.flows !== undefined) err(`${gat}.flows: only for MIGRATE`);
          if (g.kind === 'MIGRATE') {
            /* refs checked above */
          } else if (!Array.isArray(g.refs) || g.refs.length === 0) err(`${gat}.refs: expected at least one place`);
          else {
            g.refs.forEach((r, j) => checkRef(r, `${gat}.refs[${j}]`));
            const count = g.refs.length;
            if (g.kind === 'CIRCLE' && count !== 1) err(`${gat}.refs: CIRCLE takes exactly one place`);
            if (g.kind === 'SPAN' && count !== 2) err(`${gat}.refs: SPAN takes exactly two places`);
            if (g.kind === 'SWEEP' && count < 2) err(`${gat}.refs: SWEEP needs a start and an end`);
            if (g.kind === 'TRACE' && count < 2 && lineRefs === 0) err(`${gat}.refs: TRACE needs two places, or one ROUTE or FRONT feature`);
            if (g.kind === 'MOVE' && count < 2 && lineRefs === 0) err(`${gat}.refs: MOVE needs a start and an end, or one ROUTE feature`);
            if (g.kind === 'SIGNAL' && count > 2) err(`${gat}.refs: SIGNAL takes the sender and the receiver, or the receiver alone`);
            if (g.kind === 'SCATTER' && (count !== 1 || !isObj(g.refs[0]) || features.get(String(g.refs[0].featureId))?.kind !== 'HERD'))
              err(`${gat}.refs: SCATTER takes exactly one HERD feature`);
          }
          if (g.kind === 'CIRCLE' ? !isNum(g.radiusKm) || g.radiusKm <= 0 : g.radiusKm !== undefined) err(`${gat}.radiusKm: required for CIRCLE (positive), and only for CIRCLE`);
          if (g.note !== undefined) str(g, 'note', gat);
          if (g.leg !== undefined && (g.kind !== 'MOVE' || !oneOf(g.leg, MOVE_LEGS))) err(`${gat}.leg: only for MOVE, one of ${MOVE_LEGS.join(', ')}`);
          if (g.mover !== undefined) {
            if (g.kind !== 'MOVE') err(`${gat}.mover: only for MOVE`);
            else if (g.side !== undefined) err(`${gat}.side: the mover already says whose force it is`);
            else shown(g.mover, `${gat}.mover`);
          }
          if (g.side !== undefined && ((g.kind !== 'MOVE' && g.kind !== 'SIGNAL') || !oneOf(g.side, ALLEGIANCES))) err(`${gat}.side: only for MOVE and SIGNAL, one of ${ALLEGIANCES.join(', ')}`);
          if (g.earlier !== undefined) str(g, 'earlier', gat);
          if (g.then !== undefined) {
            if (depth >= 2) err(`${gat}.then: at most three gestures in a row`);
            else checkGesture(g.then, `${gat}.then`, depth + 1);
          }
        };
        if (beat.gesture !== undefined) {
          shows = true;
          checkGesture(beat.gesture, `${bat}.gesture`, 0);
        }

        if (beat.frame !== undefined) {
          if (!isObj(beat.frame)) err(`${bat}.frame: expected { center, zoom }`);
          else {
            geo(beat.frame.center, `${bat}.frame.center`);
            if (!isNum(beat.frame.zoom) || beat.frame.zoom <= 0) err(`${bat}.frame.zoom: expected a positive number`);
          }
        }

        if (beat.exhibit !== undefined) {
          const e = beat.exhibit;
          const info = isObj(e) && isStr(e.exhibitId) ? exhibits.get(e.exhibitId) : undefined;
          if (!isObj(e) || !info) err(`${bat}.exhibit: unknown exhibit "${isObj(e) ? String(e.exhibitId) : ''}"`);
          else {
            shows = true;
            usedExhibits.add(e.exhibitId as string);
            if (e.highlight !== undefined) {
              if (!Array.isArray(e.highlight) || !e.highlight.every((h) => Number.isInteger(h) && h >= 0 && h < info.highlightable))
                err(`${bat}.exhibit.highlight: expected indexes below ${info.highlightable} (lines, rows or marks of a reconstruction)`);
            }
          }
        }

        if (beat.underlay !== undefined) {
          if (!Array.isArray(beat.underlay) || beat.underlay.length === 0) err(`${bat}.underlay: expected exhibit ids (omit it rather than leave it empty)`);
          else
            for (const id of beat.underlay) {
              const info = isStr(id) ? exhibits.get(id) : undefined;
              if (!info) err(`${bat}.underlay: unknown exhibit "${String(id)}"`);
              else if (!info.georeferenced) err(`${bat}.underlay: "${String(id)}" is not a georeferenced MAP`);
              else usedExhibits.add(id as string);
            }
        }

        if (beat.weather !== undefined) {
          const w = beat.weather;
          const frames = isObj(w) && isStr(w.weatherId) ? weather.get(w.weatherId) : undefined;
          if (!isObj(w) || frames === undefined) err(`${bat}.weather: unknown weather picture "${isObj(w) ? String(w.weatherId) : ''}"`);
          else {
            shows = true;
            usedWeather.add(w.weatherId as string);
            if (w.frame !== undefined && (!Number.isInteger(w.frame) || (w.frame as number) < 0 || (w.frame as number) >= frames)) err(`${bat}.weather.frame: expected a frame index below ${frames}`);
          }
        }

        if (!shows) err(`${bat}: shows nothing; every sentence needs a focus, a gesture, an exhibit or weather`);
      });
    }
  }
  if (isObj(b.replay) && Array.isArray(b.replay.scenes))
    for (const sc of b.replay.scenes) if (isObj(sc) && Array.isArray(sc.shots)) for (const sh of sc.shots) if (isObj(sh) && isStr(sh.exhibit)) usedExhibits.add(sh.exhibit);
  for (const id of exhibits.keys()) if (!usedExhibits.has(id)) err(`exhibits: "${id}" is never shown by any beat or replay shot`);
  for (const id of weather.keys()) if (!usedWeather.has(id)) err(`weather: "${id}" is never shown by any beat`);

  // Decision gate
  if (!isObj(b.decisionGate)) err('briefing.decisionGate: expected an object');
  else {
    const g = b.decisionGate;
    str(g, 'prompt', 'decisionGate');
    cite(g, 'decisionGate');
    str(g, 'historicalOutcome', 'decisionGate');
    if (!Array.isArray(g.choices) || g.choices.length !== 3) err('decisionGate.choices: expected exactly 3 choices');
    else {
      const ids = new Set<string>();
      let historical = 0;
      g.choices.forEach((c, i) => {
        const at = `decisionGate.choices[${i}]`;
        if (!isObj(c)) return err(`${at}: expected an object`);
        for (const k of ['choiceId', 'label', 'rationale', 'outcome']) str(c, k, at);
        cite(c, at);
        if (typeof c.isHistorical !== 'boolean') err(`${at}.isHistorical: expected boolean`);
        if (c.isHistorical === true) historical++;
        if (isStr(c.choiceId)) (ids.has(c.choiceId) ? err(`${at}.choiceId: duplicate`) : ids.add(c.choiceId));
      });
      if (historical !== 1) err(`decisionGate.choices: exactly one choice must be historical (found ${historical})`);
    }
    if (!Array.isArray(g.groundTruth) || g.groundTruth.length === 0) err('decisionGate.groundTruth: expected a non-empty array');
    else
      g.groundTruth.forEach((t, i) => {
        if (!isObj(t)) return err(`decisionGate.groundTruth[${i}]: expected an object`);
        str(t, 'believed', `decisionGate.groundTruth[${i}]`);
        str(t, 'actual', `decisionGate.groundTruth[${i}]`);
        cite(t, `decisionGate.groundTruth[${i}]`);
      });

    if (g.groundTruthMap !== undefined) {
      const at = 'decisionGate.groundTruthMap';
      const m = g.groundTruthMap;
      if (!isObj(m)) err(`${at}: expected an object`);
      else {
        mapState(m.mapState, `${at}.mapState`);
        if (!Array.isArray(m.corrections)) err(`${at}.corrections: expected an array`);
        else {
          const corrected = new Set<string>();
          m.corrections.forEach((c, i) => {
            const cat = `${at}.corrections[${i}]`;
            if (!isObj(c)) return err(`${cat}: expected an object`);
            if (!isStr(c.featureId) || !featureIds.has(c.featureId)) err(`${cat}.featureId: unknown map feature`);
            else if (corrected.has(c.featureId)) err(`${cat}.featureId: "${c.featureId}" is corrected twice`);
            else corrected.add(c.featureId);
            if (!oneOf(c.verdict, PLOT_VERDICTS)) err(`${cat}.verdict: expected one of ${PLOT_VERDICTS.join(', ')}`);
            if (c.verdict === 'MISPLACED') geo(c.actualPosition, `${cat}.actualPosition`);
            else if (c.actualPosition !== undefined) err(`${cat}.actualPosition: only MISPLACED takes an actual position`);
            if (c.verdict === 'DISPERSED' && isStr(c.featureId) && featureKinds.get(c.featureId) !== 'HERD') err(`${cat}.verdict: only a HERD can be DISPERSED`);
            str(c, 'note', cat);
            cite(c, cat);
          });
        }
        if (!Array.isArray(m.unplotted)) err(`${at}.unplotted: expected an array`);
        else {
          // Share the id set so unplotted features cannot shadow plotted ones.
          const ids = new Set(featureIds);
          m.unplotted.forEach((f, i) => {
            feature(f, `${at}.unplotted[${i}]`, ids);
            if (isObj(f)) str(f, 'note', `${at}.unplotted[${i}]`);
          });
        }
      }
    }
  }

  // Replay: the historical order played out. Forces must be on the field before they act, and stay off it once gone.
  if (b.replay !== undefined) {
    const r = b.replay;
    if (!isObj(r)) err('replay: expected an object');
    else {
      str(r, 'title', 'replay');
      for (const k of ['otherwise', 'result']) {
        const o = r[k];
        if (!isObj(o)) err(`replay.${k}: expected { text, sourceIds }`);
        else {
          str(o, 'text', `replay.${k}`);
          cite(o, `replay.${k}`);
        }
      }
      if (isObj(r.otherwise) && isStr(r.otherwise.text) && splitSentences(r.otherwise.text).length !== 3)
        err(`replay.otherwise.text: expected exactly three sentences (two saying which order was given, one saying why), found ${splitSentences(r.otherwise.text).length}`);
      const frame = (v: unknown, at: string) => {
        if (!isObj(v)) return err(`${at}: expected { center, spanKm }`);
        geo(v.center, `${at}.center`);
        if (!isNum(v.spanKm) || v.spanKm <= 0) err(`${at}.spanKm: expected a positive number of kilometres`);
      };
      const line = (v: unknown, at: string) => {
        if (!Array.isArray(v) || v.length !== 2) return err(`${at}: expected the two ends of the line`);
        v.forEach((p, i) => geo(p, `${at}[${i}]`));
      };

      /** Works by id: whether men can be put into it (a trench, dugouts or shell holes). */
      const works = new Map<string, boolean>();
      if (r.works !== undefined) {
        if (!Array.isArray(r.works) || r.works.length === 0) err('replay.works: expected at least one work (omit it rather than leave it empty)');
        else
          r.works.forEach((w, i) => {
            const at = `replay.works[${i}]`;
            if (!isObj(w)) return err(`${at}: expected an object`);
            cite(w, at);
            fieldwork(w, w, at);
            if (w.label !== undefined) str(w, 'label', at);
            if (!oneOf(w.allegiance, ALLEGIANCES)) err(`${at}.allegiance: invalid allegiance`);
            if (w.unbuilt !== undefined && typeof w.unbuilt !== 'boolean') err(`${at}.unbuilt: expected true or false`);
            if (w.featureId !== undefined && (!isStr(w.featureId) || !featureIds.has(w.featureId))) err(`${at}.featureId: unknown map feature`);
            if (!isStr(w.workId)) err(`${at}.workId: expected non-empty string`);
            else if (works.has(w.workId)) err(`${at}.workId: duplicate "${w.workId}"`);
            else works.set(w.workId, w.kind !== 'WIRE' && w.kind !== 'POST' && w.kind !== 'MINEFIELD' && w.kind !== 'INUNDATION' && w.kind !== 'DEVASTATION');
          });
      }
      /** Deportation sites by id: open as the replay stands, whether a count is known, and whether people are held there. */
      const sites = new Map<string, { open: boolean; counted: boolean; holding: boolean; population: boolean }>();
      if (r.sites !== undefined) {
        if (!Array.isArray(r.sites) || r.sites.length === 0) err('replay.sites: expected at least one site (omit it rather than leave it empty)');
        else
          r.sites.forEach((x, i) => {
            const at = `replay.sites[${i}]`;
            if (!isObj(x)) return err(`${at}: expected an object`);
            cite(x, at);
            str(x, 'name', at);
            geo(x.position, `${at}.position`);
            if (!oneOf(x.kind, SITE_KINDS)) err(`${at}.kind: expected one of ${SITE_KINDS.join(', ')}`);
            if (x.held !== undefined && (!isNum(x.held) || x.held < 0)) err(`${at}.held: expected a number a source counts`);
            if (x.unopened !== undefined && typeof x.unopened !== 'boolean') err(`${at}.unopened: expected true or false`);
            if (x.kind === 'POPULATION' && x.held === undefined) err(`${at}.held: a POPULATION needs the number a source counts`);
            if (x.tabled !== undefined && (x.kind !== 'POPULATION' || !isNum(x.tabled) || x.tabled < 0)) err(`${at}.tabled: only a POPULATION takes one, a number a document lists`);
            if (!isStr(x.siteId)) err(`${at}.siteId: expected non-empty string`);
            else if (sites.has(x.siteId)) err(`${at}.siteId: duplicate "${x.siteId}"`);
            else sites.set(x.siteId, { open: x.unopened !== true, counted: x.held !== undefined, holding: x.kind === 'GHETTO' || x.kind === 'TRANSIT_CAMP' || x.kind === 'COMMUNITY' || x.kind === 'POPULATION', population: x.kind === 'POPULATION' });
          });
      }
      const cover = (v: unknown, at: string) => {
        if (!isStr(v) || !works.has(v)) err(`${at}: unknown work "${String(v)}"`);
        else if (!works.get(v)) err(`${at}: nothing can be put into "${v}" (wire, a post, a minefield or flooded ground)`);
      };

      const shoreIds = new Set<string>();
      if (r.shores !== undefined) {
        if (!Array.isArray(r.shores) || r.shores.length === 0) err('replay.shores: expected at least one shore (omit it rather than leave it empty)');
        else r.shores.forEach((x, i) => shore(x, `replay.shores[${i}]`, shoreIds));
      }
      if (r.theaterId !== undefined && !oneOf(r.theaterId, THEATER_IDS)) err(`replay.theaterId: expected one of ${THEATER_IDS.join(', ')}`);

      /** ON the field and formed, ROUTED, or OFF it (not yet entered, left, or ended). */
      const state = new Map<string, 'ON' | 'ROUTED' | 'OFF' | 'ENDED'>();
      const acted = new Set<string>();
      const counted = new Set<string>();
      const canArrange = new Set<string>();
      const membersOf = new Map<string, string[]>();
      if (!Array.isArray(r.forces) || (r.forces.length === 0 && r.sites === undefined)) err('replay.forces: expected at least one force (a replay of a deportation may have only sites)');
      else
        r.forces.forEach((f, i) => {
          const at = `replay.forces[${i}]`;
          if (!isObj(f)) return err(`${at}: expected an object`);
          str(f, 'label', at);
          cite(f, at);
          if (!oneOf(f.kind, FORCE_KINDS)) err(`${at}.kind: expected one of ${FORCE_KINDS.join(', ')}`);
          if (isStr(f.forceId) && ['INFANTRY','CAVALRY','PEOPLE','ANIMALS'].includes(String(f.kind))) canArrange.add(f.forceId);
          if (!oneOf(f.allegiance, ALLEGIANCES)) err(`${at}.allegiance: invalid allegiance`);
          if (f.strength !== undefined && (!isNum(f.strength) || f.strength <= 0)) err(`${at}.strength: expected a positive number`);
          if (f.counted !== undefined) str(f, 'counted', at);
          if (f.members !== undefined) {
            if (!Array.isArray(f.members) || f.members.length === 0 || !f.members.every(isStr) || new Set(f.members).size !== f.members.length) err(`${at}.members: expected distinct names (omit it rather than leave it empty)`);
            else if (isStr(f.forceId)) membersOf.set(f.forceId, f.members as string[]);
          }
          if (f.position !== undefined) geo(f.position, `${at}.position`);
          if (f.front !== undefined) {
            line(f.front, `${at}.front`);
            if (f.position === undefined) err(`${at}.front: a force with a front needs a position`);
          }
          if (f.featureId !== undefined && (!isStr(f.featureId) || !featureIds.has(f.featureId))) err(`${at}.featureId: unknown map feature`);
          if (f.into !== undefined) {
            cover(f.into, `${at}.into`);
            if (f.position === undefined) err(`${at}.into: a force in a work needs a position`);
          }
          if (f.scatterKm !== undefined && (!isNum(f.scatterKm) || f.scatterKm <= 0 || f.position === undefined)) err(`${at}.scatterKm: expected a positive number, on a force with a position`);
          if (!isStr(f.forceId)) err(`${at}.forceId: expected non-empty string`);
          else if (state.has(f.forceId)) err(`${at}.forceId: duplicate "${f.forceId}"`);
          else {
            state.set(f.forceId, f.position !== undefined ? 'ON' : 'OFF');
            if (isNum(f.strength)) counted.add(f.forceId);
            if (f.position !== undefined) acted.add(f.forceId);
          }
        });

      if (r.ground !== undefined) {
        const g = r.ground;
        if (!isObj(g)) err('replay.ground: expected an object');
        else {
          str(g, 'note', 'replay.ground');
          cite(g, 'replay.ground');
          if (!Array.isArray(g.marks) || g.marks.length === 0) err('replay.ground.marks: expected at least one mark');
          else
            g.marks.forEach((m, j) => {
              const mat = `replay.ground.marks[${j}]`;
              if (!isObj(m)) return err(`${mat}: expected an object`);
              if (!oneOf(m.shape, DIAGRAM_SHAPES)) err(`${mat}.shape: expected one of ${DIAGRAM_SHAPES.join(', ')}`);
              const need = m.shape === 'POINT' ? 1 : m.shape === 'AREA' ? 3 : 2;
              if (!Array.isArray(m.points) || m.points.length < need) err(`${mat}.points: ${String(m.shape)} needs at least ${need}`);
              else m.points.forEach((p, k) => geo(p, `${mat}.points[${k}]`));
              if (m.label !== undefined) str(m, 'label', mat);
              if (m.allegiance !== undefined && !oneOf(m.allegiance, ALLEGIANCES)) err(`${mat}.allegiance: invalid allegiance`);
            });
        }
      }

      const span = (x: unknown, at: string) => {
        const moment = /^-?\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
        if (!isObj(x) || !isStr(x.from) || !isStr(x.to) || !moment.test(x.from) || !moment.test(x.to)) return err(`${at}: expected { from, to } as YYYY-MM-DDTHH:MM`);
        if (spanSeconds(x.to) < spanSeconds(x.from)) err(`${at}: ends before it begins`);
        if (x.approximate !== undefined && typeof x.approximate !== 'boolean') err(`${at}.approximate: expected true or false`);
      };
      const clock = (c: unknown, at: string) => {
        if (!isObj(c)) return err(`${at}: expected { local, offsetMin, zone }`);
        if (!isStr(c.local) || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(c.local)) err(`${at}.local: expected the place's own time as YYYY-MM-DDTHH:MM or with seconds`);
        if (!isNum(c.offsetMin) || !Number.isInteger(c.offsetMin) || Math.abs(c.offsetMin) > 840) err(`${at}.offsetMin: expected that clock's whole minutes ahead of GMT`);
        str(c, 'zone', at);
      };
      const persons = new Set<string>();
      if (r.people !== undefined) {
        if (!Array.isArray(r.people) || r.people.length === 0) err('replay.people: expected at least one person (omit it rather than leave it empty)');
        else
          r.people.forEach((x, i) => {
            const at = `replay.people[${i}]`;
            if (!isObj(x)) return err(`${at}: expected an object`);
            cite(x, at);
            str(x, 'name', at);
            if (x.post !== undefined && !isStr(x.post)) err(`${at}.post: expected a few words`);
            if (x.portrait !== undefined) portrait(x.portrait, `${at}.portrait`);
            if (!isStr(x.personId)) err(`${at}.personId: expected non-empty string`);
            else if (persons.has(x.personId)) err(`${at}.personId: duplicate "${x.personId}"`);
            else persons.add(x.personId);
          });
      }
      if (r.reckoning !== undefined) {
        if (!isObj(r.reckoning)) err('replay.reckoning: expected an object');
        else {
          cite(r.reckoning, 'replay.reckoning');
          str(r.reckoning, 'label', 'replay.reckoning');
          if (!isNum(r.reckoning.of) || r.reckoning.of <= 0) err('replay.reckoning.of: expected the figure');
          if (r.sites === undefined) err('replay.reckoning: only a replay with sites has a count');
        }
      }
      if (r.zero !== undefined) {
        clock(r.zero, 'replay.zero');
        if (isObj(r.zero)) str(r.zero, 'label', 'replay.zero');
      }
      if (!Array.isArray(r.scenes) || r.scenes.length === 0) err('replay.scenes: expected at least one scene');
      else
        r.scenes.forEach((sc, si) => {
          const sat = `replay.scenes[${si}]`;
          if (!isObj(sc)) return err(`${sat}: expected an object`);
          str(sc, 'title', sat);
          str(sc, 'when', sat);
          if (sc.span !== undefined) span(sc.span, `${sat}.span`);
          if (sc.light !== undefined && !oneOf(sc.light, REPLAY_LIGHTS)) err(`${sat}.light: expected one of ${REPLAY_LIGHTS.join(', ')}`);
          if (sc.conditions !== undefined && (!Array.isArray(sc.conditions) || sc.conditions.length === 0 || !sc.conditions.every((c) => oneOf(c, REPLAY_CONDITIONS)))) err(`${sat}.conditions: expected some of ${REPLAY_CONDITIONS.join(', ')}`);
          if (sc.tide !== undefined) {
            tide(sc.tide, `${sat}.tide`);
            if (shoreIds.size === 0) err(`${sat}.tide: the replay has no shores for a tide to stand on`);
          }
          if (sc.frame !== undefined) frame(sc.frame, `${sat}.frame`);
          if (sc.place !== undefined) str(sc, 'place', sat);
          if (sc.theaterId !== undefined && !oneOf(sc.theaterId, THEATER_IDS)) err(`${sat}.theaterId: expected one of ${THEATER_IDS.join(', ')}`);
          if (sc.offChart !== undefined) {
            if (sc.offChart !== true) err(`${sat}.offChart: expected true (omit it otherwise)`);
            if (!isStr(sc.place)) err(`${sat}.offChart: a scene on no chart says where it is in \`place\``);
            if (sc.theaterId !== undefined || sc.frame !== undefined) err(`${sat}.offChart: a scene on no chart takes no theaterId and no frame`);
            if (Array.isArray(sc.shots) && sc.shots.some((sh) => isObj(sh) && Array.isArray(sh.events) && sh.events.length > 0)) err(`${sat}.offChart: nothing can happen on a chart that is not shown; its shots take no events`);
          }
          if (!Array.isArray(sc.shots) || sc.shots.length === 0) return err(`${sat}.shots: expected at least one shot`);
          sc.shots.forEach((sh, hi) => {
            const at = `${sat}.shots[${hi}]`;
            if (!isObj(sh)) return err(`${at}: expected an object`);
            str(sh, 'text', at);
            cite(sh, at);
            if (isStr(sh.text)) {
              const n = splitSentences(sh.text).length;
              if (n > 3) err(`${at}.text: ${n} sentences; a shot is one to three, so the map keeps up with the voice`);
            }
            if (sh.caveat !== undefined) str(sh, 'caveat', at);
            if (sh.inferred !== undefined) {
              const count = isStr(sh.text) ? splitSentences(sh.text).length : 0;
              if (!Array.isArray(sh.inferred) || sh.inferred.length === 0) err(`${at}.inferred: expected marks (omit it rather than leave it empty)`);
              else {
                sh.inferred.forEach((m, i) => {
                  if (!isObj(m) || !oneOf(m.by, INFERENCE_SOURCES)) return err(`${at}.inferred[${i}].by: expected one of ${INFERENCE_SOURCES.join(', ')}`);
                  if (typeof m.sentence !== 'number' || !Number.isInteger(m.sentence) || m.sentence < 0 || m.sentence >= count) err(`${at}.inferred[${i}].sentence: no such sentence (the shot has ${count})`);
                });
                if (!isStr(sh.caveat)) err(`${at}.inferred: a shot with a marked sentence says in \`caveat\` whose reading it is, or what it is inferred from`);
                if (sh.inference !== undefined) err(`${at}: \`inference\` marks the whole shot; give that or \`inferred\`, not both`);
              }
            }
            if (sh.tide !== undefined) {
              tide(sh.tide, `${at}.tide`);
              if (shoreIds.size === 0) err(`${at}.tide: the replay has no shores for a tide to stand on`);
            }
            if (sh.frame !== undefined) frame(sh.frame, `${at}.frame`);
            if (sh.advice !== undefined) {
              const a = sh.advice;
              if (!isObj(a)) err(`${at}.advice: expected an object`);
              else {
                if (!oneOf(a.verdict, ADVICE_VERDICTS)) err(`${at}.advice.verdict: expected one of ${ADVICE_VERDICTS.join(', ')}`);
                if (!isStr(a.advisorRole) || !advisorRoles.has(a.advisorRole)) err(`${at}.advice.advisorRole: no such advisor`);
                const node = isStr(a.nodeId) && nodes ? nodes[a.nodeId] : undefined;
                if (!isObj(node)) err(`${at}.advice.nodeId: unknown node`);
                else {
                  if (node.advisorRole !== a.advisorRole) err(`${at}.advice: node "${String(a.nodeId)}" is not ${String(a.advisorRole)}'s report`);
                  if (!isStr(a.said) || !isStr(node.transcript) || !node.transcript.includes(a.said)) err(`${at}.advice.said: must appear word for word in the transcript of "${String(a.nodeId)}"`);
                }
              }
            }
            if (sh.when !== undefined) str(sh, 'when', at);
            if (sh.span !== undefined) span(sh.span, `${at}.span`);
            if (sh.clock !== undefined) clock(sh.clock, `${at}.clock`);
            if (sh.exhibit !== undefined && (!isStr(sh.exhibit) || !exhibits.has(sh.exhibit))) err(`${at}.exhibit: unknown exhibit "${String(sh.exhibit)}"`);
            if (sh.people !== undefined) {
              if (!Array.isArray(sh.people) || sh.people.length === 0) err(`${at}.people: expected at least one person (omit it rather than leave it empty)`);
              else
                sh.people.forEach((x, n) => {
                  if (!isObj(x) || !isStr(x.person) || !persons.has(x.person)) return err(`${at}.people[${n}].person: unknown person "${isObj(x) ? String(x.person) : ''}"`);
                  if (x.fates !== undefined && (!Array.isArray(x.fates) || x.fates.some((f) => !oneOf(f, PERSON_FATES)))) err(`${at}.people[${n}].fates: expected some of ${PERSON_FATES.join(', ')}`);
                  if (x.word !== undefined && !isStr(x.word)) err(`${at}.people[${n}].word: expected a few words`);
                });
            }
            if (sh.words !== undefined) {
              const w = sh.words;
              if (!isObj(w)) err(`${at}.words: expected { text, by }`);
              else {
                str(w, 'text', `${at}.words`);
                str(w, 'by', `${at}.words`);
                if (w.where !== undefined) str(w, 'where', `${at}.words`);
                if (w.given !== undefined) str(w, 'given', `${at}.words`);
              }
            }
            if (sh.conditions !== undefined && (!Array.isArray(sh.conditions) || !sh.conditions.every((c) => oneOf(c, REPLAY_CONDITIONS)))) err(`${at}.conditions: expected a list of ${REPLAY_CONDITIONS.join(', ')} (it may be empty)`);
            if (sh.elements !== undefined) {
              const el = sh.elements;
              if (!isObj(el) || (el.temperature === undefined && el.wind === undefined && el.surface === undefined)) err(`${at}.elements: expected at least one of temperature, wind, surface`);
              else {
                if (el.temperature !== undefined) {
                  const t = el.temperature;
                  if (!isObj(t) || !isNum(t.value) || (t.unit !== 'F' && t.unit !== 'C')) err(`${at}.elements.temperature: expected { value, unit: F or C }`);
                  else if (t.low !== undefined && (!isNum(t.low) || t.low > t.value)) err(`${at}.elements.temperature.low: expected a reading no higher than value`);
                }
                if (el.wind !== undefined) {
                  const w = el.wind;
                  if (!isObj(w)) err(`${at}.elements.wind: expected an object`);
                  else {
                    if (w.fromDeg !== undefined && (!isNum(w.fromDeg) || w.fromDeg < 0 || w.fromDeg >= 360)) err(`${at}.elements.wind.fromDeg: expected a compass bearing from 0 to under 360`);
                    if (w.force !== undefined && (!isNum(w.force) || w.force < 0 || w.force > 12)) err(`${at}.elements.wind.force: expected a Beaufort force from 0 to 12`);
                  }
                }
                if (el.surface !== undefined && !oneOf(el.surface, SURFACES)) err(`${at}.elements.surface: expected one of ${SURFACES.join(', ')}`);
              }
            }
            if (sh.gauges !== undefined) {
              if (!Array.isArray(sh.gauges) || sh.gauges.length === 0) err(`${at}.gauges: expected entries (omit it rather than leave it empty)`);
              else
                sh.gauges.forEach((g, k) => {
                  const gat = `${at}.gauges[${k}]`;
                  if (!isObj(g)) return err(`${gat}: expected an object`);
                  str(g, 'label', gat);
                  if (g.clear === true) return;
                  str(g, 'unit', gat);
                  if (!isNum(g.max) || g.max <= 0) err(`${gat}.max: expected a positive number`);
                  if (!isNum(g.value) || g.value < 0 || (isNum(g.max) && g.value > g.max)) err(`${gat}.value: expected a number from 0 to max`);
                  if (g.low !== undefined && !isNum(g.low)) err(`${gat}.low: expected a number`);
                });
            }
            if (sh.tally !== undefined) {
              if (!Array.isArray(sh.tally) || sh.tally.length === 0) err(`${at}.tally: expected entries (omit it rather than leave it empty)`);
              else
                sh.tally.forEach((t, k) => {
                  if (!isObj(t)) return err(`${at}.tally[${k}]: expected an object`);
                  str(t, 'label', `${at}.tally[${k}]`);
                  str(t, 'value', `${at}.tally[${k}]`);
                  if (!oneOf(t.allegiance, ALLEGIANCES)) err(`${at}.tally[${k}].allegiance: invalid allegiance`);
                });
            }
            if (sh.formations !== undefined) {
              const assigned = new Set<string>();
              if (!Array.isArray(sh.formations) || sc.offChart) err(`${at}.formations: expected an array on a chart`);
              else for (const track of sh.formations) {
                if (!isObj(track) || !isStr(track.force) || !canArrange.has(track.force) || assigned.has(track.force) ||
                    !isNum(track.marks) || !Number.isInteger(track.marks) || track.marks < 1 || track.marks > 400 ||
                    !Array.isArray(track.keys) || !track.keys.length) {
                  err(`${at}.formations: use one track per foot, horse, crowd or animal group, with 1–400 marks and at least one key`);
                  continue;
                }
                assigned.add(track.force);
                let previous = -1;
                for (const k of track.keys) {
                  const range = (v: unknown, min: number, max: number) => isNum(v) && v >= min && v <= max;
                  if (!isObj(k) || !isNum(k.time) || k.time <= previous || k.time > 1 || (previous < 0 && k.time !== 0) ||
                      !Number.isInteger(k.files) || !range(k.files,1,track.marks) || !range(k.interval,0.5,4) || !range(k.distance,0.5,4) ||
                      !Number.isInteger(k.group) || !range(k.group,0,400) || !range(k.gap,0,10) || !range(k.disorder,0,1) ||
                      typeof k.stagger !== 'boolean' || (k.facing !== undefined && !range(k.facing,0,360))) {
                    err(`${at}.formations: invalid layout for ${track.force}. Start at 0 and use increasing times through 1.`);
                    break;
                  }
                  previous = k.time;
                }
              }
            }
            if (sh.reveals !== undefined) {
              const seen = new Set<string>();
              if (!Array.isArray(sh.reveals) || sc.offChart) err(`${at}.reveals: expected an array on a chart`);
              else for (const cue of sh.reveals) {
                if (!isObj(cue) || !isNum(cue.atFraction) || cue.atFraction <= 0 || cue.atFraction > 1 || !Array.isArray(cue.forces) || !cue.forces.length) {
                  err(`${at}.reveals: name forces and a fraction above 0 through 1`);
                  continue;
                }
                for (const id of cue.forces) {
                  if (!isStr(id) || !state.has(id) || seen.has(id)) err(`${at}.reveals: unknown or repeated force "${String(id)}"`);
                  else seen.add(id);
                }
              }
            }
            if (!Array.isArray(sh.events)) return err(`${at}.events: expected an array (it may be empty)`);
            // Events are checked in the order they happen, so a force may enter and fire in one shot.
            const ordered = sh.events.map((e, k) => ({ e, k })).sort((x, y) => (isObj(x.e) && isNum(x.e.start) ? x.e.start : -1) - (isObj(y.e) && isNum(y.e.start) ? y.e.start : -1));
            for (const { e, k } of ordered) {
              const eat = `${at}.events[${k}]`;
              if (!isObj(e)) {
                err(`${eat}: expected an object`);
                continue;
              }
              if (!oneOf(e.kind, REPLAY_EVENT_KINDS)) {
                err(`${eat}.kind: expected one of ${REPLAY_EVENT_KINDS.join(', ')}`);
                continue;
              }
              for (const key of ['start', 'end']) if (e[key] !== undefined && (!isNum(e[key]) || (e[key] as number) < 0 || (e[key] as number) > 1)) err(`${eat}.${key}: expected a fraction of the shot from 0 to 1`);
              if (isNum(e.start) && isNum(e.end) && e.end <= e.start) err(`${eat}: end must come after start`);
              const kind = e.kind;
              /** The force named in `key` must exist and be in one of these states. */
              const need = (key: string, ...states: string[]): string | undefined => {
                const id = e[key];
                if (!isStr(id) || !state.has(id)) {
                  err(`${eat}.${key}: unknown force "${String(id)}"`);
                  return undefined;
                }
                acted.add(id);
                const now = state.get(id)!;
                if (!states.includes(now)) err(`${eat}.${key}: "${id}" is ${now === 'OFF' ? 'not on the field (ENTER it first)' : now === 'ENDED' ? 'no longer a force' : now === 'ROUTED' ? 'routed (RALLY it first)' : 'already on the field'}`);
                return id;
              };
              if (kind === 'ENTER') {
                const id = need('force', 'OFF');
                geo(e.to, `${eat}.to`);
                if (e.from !== undefined) geo(e.from, `${eat}.from`);
                if (e.outOf !== undefined) {
                  if (e.from !== undefined) err(`${eat}: give either from (a place) or outOf (a force)`);
                  if (!isStr(e.outOf) || !state.has(e.outOf)) err(`${eat}.outOf: unknown force "${String(e.outOf)}"`);
                  else if (state.get(e.outOf) === 'OFF') err(`${eat}.outOf: "${e.outOf}" is not on the field`);
                  else if (e.outOf === e.force) err(`${eat}.outOf: a force cannot come out of itself`);
                }
                if (e.by !== undefined && e.by !== 'PARACHUTE') err(`${eat}.by: expected PARACHUTE`);
                if (e.scatterKm !== undefined && (!isNum(e.scatterKm) || e.scatterKm <= 0)) err(`${eat}.scatterKm: expected a positive number`);
                if (e.front !== undefined) line(e.front, `${eat}.front`);
                if (e.into !== undefined) cover(e.into, `${eat}.into`);
                if (e.via !== undefined) {
                  if (!Array.isArray(e.via) || (e.from === undefined && e.outOf === undefined)) err(`${eat}.via: an ENTER takes via (an array of places) only with a from or an outOf`);
                  else e.via.forEach((p, j) => geo(p, `${eat}.via[${j}]`));
                }
                if (id) state.set(id, 'ON');
              } else if (kind === 'MOVE') {
                need('force', 'ON');
                geo(e.to, `${eat}.to`);
                if (e.via !== undefined) {
                  if (!Array.isArray(e.via)) err(`${eat}.via: expected an array of places`);
                  else e.via.forEach((p, j) => geo(p, `${eat}.via[${j}]`));
                }
                if (e.front !== undefined) line(e.front, `${eat}.front`);
                if (e.pace !== undefined && !oneOf(e.pace, REPLAY_PACES)) err(`${eat}.pace: expected one of ${REPLAY_PACES.join(', ')}`);
                if (e.scatterKm !== undefined && (!isNum(e.scatterKm) || e.scatterKm <= 0)) err(`${eat}.scatterKm: expected a positive number`);
                if (e.into !== undefined) cover(e.into, `${eat}.into`);
              } else if (kind === 'FIRE' || kind === 'ILLUMINATE') {
                need('force', 'ON');
                if (kind === 'FIRE' && !oneOf(e.weapon, REPLAY_WEAPONS)) err(`${eat}.weapon: expected one of ${REPLAY_WEAPONS.join(', ')}`);
                if ((e.target === undefined) === (e.at === undefined)) err(`${eat}: give either target (a force) or at (a place)`);
                else if (e.target !== undefined) need('target', 'ON', 'ROUTED');
                else geo(e.at, `${eat}.at`);
              } else if (kind === 'CLASH') {
                if (!Array.isArray(e.forces) || e.forces.length < 2) err(`${eat}.forces: a CLASH needs two or more forces`);
                else
                  e.forces.forEach((id, j) => {
                    if (!isStr(id) || !state.has(id)) return err(`${eat}.forces[${j}]: unknown force "${String(id)}"`);
                    acted.add(id);
                    if (state.get(id) !== 'ON') err(`${eat}.forces[${j}]: "${id}" is not on the field and formed`);
                  });
              } else if (kind === 'HOLD') need('force', 'ON');
              else if (kind === 'FORM') {
                if (!oneOf(e.formation, REPLAY_FORMATIONS)) err(`${eat}.formation: expected one of ${REPLAY_FORMATIONS.join(', ')}`);
                if ((e.force === undefined) === (e.forces === undefined)) err(`${eat}: give either force or forces`);
                else if (e.force !== undefined) need('force', 'ON');
                else if (!Array.isArray(e.forces) || e.forces.length === 0) err(`${eat}.forces: expected one or more forces`);
                else
                  e.forces.forEach((id, j) => {
                    if (!isStr(id) || !state.has(id)) return err(`${eat}.forces[${j}]: unknown force "${String(id)}"`);
                    acted.add(id);
                    if (state.get(id) !== 'ON') err(`${eat}.forces[${j}]: "${id}" is not on the field and formed`);
                  });
                if (e.shares !== undefined && (!isObj(e.shares) || e.count === undefined || !Array.isArray(e.forces) || !Object.entries(e.shares).every(([id, n]) => (e.forces as unknown[]).includes(id) && isNum(n) && Number.isInteger(n) && n >= 1) || Object.values(e.shares).reduce((a: number, n) => a + (isNum(n) ? n : 0), 0) > (isNum(e.count) ? e.count : 0))) err(`${eat}.shares: expected whole numbers of squares for some of its forces, adding up to no more than count`);
                if (e.count !== undefined && (e.formation !== 'SQUARE' || !isNum(e.count) || !Number.isInteger(e.count) || e.count < 1)) err(`${eat}.count: expected a whole number of squares`);
              }
              else if (kind === 'LOSS') {
                const id = need('force', 'ON', 'ROUTED');
                if (e.remaining !== undefined && id && !counted.has(id)) err(`${eat}.remaining: "${id}" has no starting strength to count down from (give the force a strength, or use severity)`);
                if ((e.remaining === undefined) === (e.severity === undefined)) err(`${eat}: give either remaining (a sourced count) or severity`);
                else if (e.remaining !== undefined && (!isNum(e.remaining) || e.remaining < 0)) err(`${eat}.remaining: expected a number`);
                else if (e.severity !== undefined && !oneOf(e.severity, REPLAY_SEVERITIES)) err(`${eat}.severity: expected one of ${REPLAY_SEVERITIES.join(', ')}`);
              } else if (kind === 'ROUT') {
                const id = need('force', 'ON');
                if (e.to !== undefined) geo(e.to, `${eat}.to`);
                if (id) state.set(id, 'ROUTED');
              } else if (kind === 'RALLY') {
                const id = need('force', 'ROUTED');
                if (id) state.set(id, 'ON');
              } else if (kind === 'DESTROY') {
                const id = need('force', 'ON', 'ROUTED');
                if (!oneOf(e.how, REPLAY_ENDS)) err(`${eat}.how: expected one of ${REPLAY_ENDS.join(', ')}`);
                if (id) state.set(id, 'ENDED');
              } else if (kind === 'LEAVE') {
                const id = need('force', 'ON', 'ROUTED');
                if (e.to !== undefined) geo(e.to, `${eat}.to`);
                if (id) state.set(id, 'OFF');
              } else if (kind === 'FALL') {
                str(e, 'name', eat);
                if (!oneOf(e.fate, REPLAY_FATES)) err(`${eat}.fate: expected one of ${REPLAY_FATES.join(', ')}`);
                if ((e.force === undefined) === (e.at === undefined)) err(`${eat}: give either force (whom they were with) or at (a place)`);
                else if (e.force !== undefined) {
                  const id = need('force', 'ON', 'ROUTED');
                  const members = id ? membersOf.get(id) : undefined;
                  if (members && isStr(e.name) && !members.includes(e.name)) err(`${eat}.name: "${e.name}" is not one of the members of "${id}" (${members.join(', ')})`);
                } else geo(e.at, `${eat}.at`);
              } else if (kind === 'CAMP') {
                need('force', 'ON');
                if (e.at !== undefined) geo(e.at, `${eat}.at`);
              } else if (kind === 'BURN') {
                if ((e.force === undefined) === (e.at === undefined)) err(`${eat}: give either force (a ship afire) or at (a place)`);
                else if (e.force !== undefined) need('force', 'ON', 'ROUTED');
                else geo(e.at, `${eat}.at`);
              } else if (kind === 'NOTE') {
                geo(e.at, `${eat}.at`);
                str(e, 'text', eat);
              } else if (kind === 'DETONATE') {
                geo(e.at, `${eat}.at`);
                if (e.heightM !== undefined && (!isNum(e.heightM) || e.heightM <= 0)) err(`${eat}.heightM: expected a positive number of metres`);
                if (e.rings !== undefined) {
                  if (!Array.isArray(e.rings) || e.rings.length === 0) err(`${eat}.rings: expected rings (omit it rather than leave it empty)`);
                  else
                    e.rings.forEach((g, n) => {
                      if (!isObj(g) || !isNum(g.radiusKm) || g.radiusKm <= 0) err(`${eat}.rings[${n}].radiusKm: expected a positive number`);
                      if (isObj(g)) str(g, 'label', `${eat}.rings[${n}]`);
                    });
                }
              } else if (kind === 'FIND') {
                geo(e.at, `${eat}.at`);
                str(e, 'text', eat);
                if (e.radiusKm !== undefined && (typeof e.radiusKm !== 'number' || !(e.radiusKm > 0))) err(`${eat}.radiusKm: expected a positive number`);
              } else if (kind === 'BOMBARD') {
                if (!oneOf(e.weight, BOMBARD_WEIGHTS)) err(`${eat}.weight: expected one of ${BOMBARD_WEIGHTS.join(', ')}`);
                if ((e.at === undefined) === (e.front === undefined)) err(`${eat}: give either at (a place) or front (the two ends of a line)`);
                else if (e.at !== undefined) geo(e.at, `${eat}.at`);
                else line(e.front, `${eat}.front`);
                if (e.to !== undefined) geo(e.to, `${eat}.to`);
                if (e.radiusKm !== undefined && (!isNum(e.radiusKm) || e.radiusKm <= 0)) err(`${eat}.radiusKm: expected a positive number`);
                if (e.weapon !== undefined && !(e.weapon === 'ARTILLERY' || e.weapon === 'HEAVY_ARTILLERY' || e.weapon === 'MORTARS' || e.weapon === 'GAS_SHELLS' || e.weapon === 'NAVAL_GUNS' || e.weapon === 'BOMBS' || e.weapon === 'ROCKETS')) err(`${eat}.weapon: a BOMBARD takes ARTILLERY, HEAVY_ARTILLERY, MORTARS, GAS_SHELLS, NAVAL_GUNS, BOMBS or ROCKETS`);
                if (e.force !== undefined && e.from !== undefined) err(`${eat}: give either force (guns on the field) or from (where the fire comes from)`);
                if (e.force !== undefined) need('force', 'ON');
                if (e.from !== undefined) geo(e.from, `${eat}.from`);
              } else if (kind === 'SMOKE') {
                if ((e.at === undefined) === (e.front === undefined)) err(`${eat}: give either at (a place) or front (the two ends of a line)`);
                else if (e.at !== undefined) geo(e.at, `${eat}.at`);
                else line(e.front, `${eat}.front`);
                if (e.radiusKm !== undefined && (!isNum(e.radiusKm) || e.radiusKm <= 0)) err(`${eat}.radiusKm: expected a positive number`);
                if (e.force !== undefined) need('force', 'ON');
              } else if (kind === 'OPEN' || kind === 'CLOSE') {
                const x = isStr(e.site) ? sites.get(e.site) : undefined;
                if (!x) err(`${eat}.site: unknown site "${String(e.site)}"`);
                else if (kind === 'OPEN') {
                  if (x.open) err(`${eat}.site: "${String(e.site)}" is already on the chart (mark it unopened to bring it on later)`);
                  x.open = true;
                } else if (!x.open) err(`${eat}.site: "${String(e.site)}" has not been opened`);
              } else if (kind === 'DEPORT') {
                const from = isStr(e.site) ? sites.get(e.site) : undefined;
                const to = isStr(e.toSite) ? sites.get(e.toSite) : undefined;
                if (!from) err(`${eat}.site: unknown site "${String(e.site)}"`);
                else if (!from.open) err(`${eat}.site: "${String(e.site)}" has not been opened`);
                else if (!from.holding) err(`${eat}.site: transports leave a ghetto, a transit camp or a community`);
                if (!to) err(`${eat}.toSite: unknown site "${String(e.toSite)}"`);
                else if (!to.open) err(`${eat}.toSite: "${String(e.toSite)}" has not been opened`);
                if (e.site === e.toSite) err(`${eat}: a transport goes somewhere else`);
                if (e.count !== undefined && (!isNum(e.count) || e.count <= 0)) err(`${eat}.count: expected a number a source counts`);
                if (e.remaining !== undefined && (!isNum(e.remaining) || e.remaining < 0)) err(`${eat}.remaining: expected a number a source counts`);
                if (e.remaining !== undefined && from && !from.counted) err(`${eat}.remaining: "${String(e.site)}" has no sourced count to come down from (give the site held)`);
                if (e.via !== undefined) { if (!Array.isArray(e.via)) err(`${eat}.via: expected a list of places`); else e.via.forEach((p, n) => geo(p, `${eat}.via[${n}]`)); }
              } else if (kind === 'RING') {
                geo(e.at, `${eat}.at`);
                if (!isStr(e.text)) err(`${eat}.text: a ringed place is lettered`);
              } else if (kind === 'KILL' || kind === 'COUNT') {
                const x = isStr(e.site) ? sites.get(e.site) : undefined;
                if (e.site !== undefined || kind === 'KILL') {
                  if (!x) err(`${eat}.site: unknown site "${String(e.site)}"`);
                  else if (!x.open) err(`${eat}.site: "${String(e.site)}" has not been opened`);
                } else if (!isStr(e.text) && e.means === undefined) err(`${eat}.text: a COUNT of everything says whose figure it is`);
                if (e.count !== undefined && (!isNum(e.count) || e.count <= 0)) err(`${eat}.count: expected a number a source counts`);
                if (e.means !== undefined && (kind !== 'COUNT' || e.site !== undefined || !oneOf(e.means, KILLING_MEANS) || e.count === undefined)) err(`${eat}.means: only a COUNT with a count and no site takes one of ${KILLING_MEANS.join(', ')}`);
                if (kind === 'COUNT' && e.count === undefined && e.remaining === undefined) err(`${eat}: a COUNT gives a count or what remains`);
                if (e.remaining !== undefined && (kind !== 'COUNT' || !isNum(e.remaining) || e.remaining < 0 || !x || !x.counted)) err(`${eat}.remaining: only a COUNT of a site with a sourced count takes one`);
              } else if (kind === 'WRECK' || kind === 'DIG') {
                if (!isStr(e.work) || !works.has(e.work)) err(`${eat}.work: unknown work "${String(e.work)}"`);
                const allowed = kind === 'WRECK' ? ['BATTERED', 'LEVELLED'] : ['UNFINISHED', 'INTACT'];
                if (kind === 'WRECK' ? !oneOf(e.state, allowed) : e.state !== undefined && !oneOf(e.state, allowed)) err(`${eat}.state: a ${kind} takes ${allowed.join(' or ')}`);
                if (e.force !== undefined) need('force', 'ON');
              }
              if (e.of !== undefined) {
                const pop = isStr(e.of) ? sites.get(e.of) : undefined;
                if (kind !== 'DEPORT' && kind !== 'KILL') err(`${eat}.of: only a DEPORT or a KILL takes one`);
                else if (!pop || !pop.population) err(`${eat}.of: "${String(e.of)}" is not a POPULATION site`);
                else if (e.count === undefined) err(`${eat}.of: nothing can be counted out of a population without a count`);
              }
              if (kind !== 'DEPORT' && kind !== 'OPEN' && kind !== 'CLOSE' && kind !== 'KILL' && kind !== 'COUNT') for (const key of ['site', 'toSite', 'count']) if (e[key] !== undefined && !(key === 'count' && kind === 'FORM')) err(`${eat}.${key}: only a DEPORT (or, for site, an OPEN or CLOSE) takes one`);
              if (e.into !== undefined && kind !== 'ENTER' && kind !== 'MOVE') err(`${eat}.into: only ENTER and MOVE put a force into a work`);
              if (kind !== 'ENTER') for (const key of ['outOf', 'by']) if (e[key] !== undefined) err(`${eat}.${key}: only an ENTER takes one`);
            }
          });
        });
      for (const [id, s] of state) if (!acted.has(id)) err(`replay.forces: "${id}" never appears${s === 'OFF' ? ' (no position and no ENTER)' : ''}`);
    }
  }

  for (const id of sourceIds) if (!citedIds.has(id)) err(`sources: "${id}" is listed but never cited`);

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, briefing: input as unknown as FactionBriefing, errors: [] };
}
