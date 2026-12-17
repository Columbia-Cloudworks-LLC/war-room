import type { FormationTrack } from '../types/briefing';
import type {
  ReplaySite, KillingMeans, PersonFate, ReplayPerson, Allegiance, BombardWeight, Elements, Gauge, GeoPoint, Replay, ReplayClock, ReplayCondition, ReplayEnd, ReplayEvent, ReplayFate, ReplayForce, ReplayLight, ReplayPace, ReplayScene, ReplayShot, ReplayWeapon, ReplayWork, WorkState } from '../types/briefing';
import { splitSentences } from './sentences';

/**
 * The replay as a skin needs it: where every force stands, in what state, at
 * any instant of any shot. Pure and presentation-agnostic (no pixels, no
 * colours, no clocks), and stateless like beats: `momentAt` can be asked for
 * any shot at any progress, so a skin can pause, jump and play again.
 */

export interface FlatShot {
  index: number;
  sceneIndex: number;
  /** Index within its scene. */
  shotIndex: number;
  scene: ReplayScene;
  shot: ReplayShot;
}

export function flattenReplay(replay: Replay): FlatShot[] {
  const out: FlatShot[] = [];
  replay.scenes.forEach((scene, sceneIndex) => scene.shots.forEach((shot, shotIndex) => out.push({ index: out.length, sceneIndex, shotIndex, scene, shot })));
  return out;
}

/** A person a replay follows, as they stand at an instant. */
export interface PersonMoment {
  person: ReplayPerson;
  /** Spoken of in the current shot. */
  shown: boolean;
  /** Prison bars over the portrait: 0 none, 1 down. */
  bars: number;
  /** The cross stamped over a portrait: 0 none, 1 struck. */
  cross: number;
  /** Where the current shot lists this person (they are shown in that order); -1 when it does not. */
  order: number;
  /** Every fate so far, in order. */
  fates: PersonFate[];
  /** The words under the portrait, as last given. */
  word?: string;
}

/**
 * Where each of a replay's people stands at `u` (0 to 1) through shot `index`: stateless, like
 * `momentAt`. A shot's fates for a person play one after another across the first four fifths of the shot.
 */
export function peopleAt(replay: Replay, index: number, u: number): PersonMoment[] {
  const shots = flattenReplay(replay);
  return (replay.people ?? []).map((person): PersonMoment => {
    const m: PersonMoment = { person, shown: false, order: -1, bars: 0, cross: 0, fates: [] };
    shots.slice(0, index + 1).forEach((fs) => {
      const entry = fs.shot.people?.find((x) => x.person === person.personId);
      if (!entry) return;
      const now = fs.index === index;
      if (now) { m.shown = true; m.order = fs.shot.people!.indexOf(entry); }
      const fates = entry.fates ?? [];
      fates.forEach((fate, i) => {
        // Each fate has its own slice of the shot; in an earlier shot it has long since happened.
        const p = now ? Math.max(0, Math.min(1, ((u / 0.8) * fates.length - i))) : 1;
        if (p <= 0) return;
        m.fates.push(fate);
        if (fate === 'IMPRISONED') m.bars = Math.max(m.bars, p);
        else if (fate === 'RELEASED') m.bars = Math.min(m.bars, 1 - p);
        else if (fate === 'DEAD') m.cross = p;
      });
      if (entry.word && (!now || u > 0.15 || fates.length === 0)) m.word = entry.word;
    });
    return m;
  });
}

/** How long a shot's movement takes when nobody is speaking it, in seconds: by its length in words, and the recorded words read after it. */
export function shotSeconds(shot: ReplayShot): number {
  const words = shot.text.trim().split(/\s+/).length;
  const own = Math.max(5, Math.min(14, 1.5 + words * 0.36));
  if (!shot.words) return own;
  const quoted = `${shot.words.by} ${shot.words.text}`.trim().split(/\s+/).length;
  return own + Math.min(16, 1 + quoted * 0.36);
}

/** What the storyteller says for a shot: its telling, then any recorded words, introduced by who said them. */
export function shotSpoken(shot: ReplayShot): string {
  return shot.words ? `${shot.text.trim()} ${shot.words.by}: ${shot.words.text.trim()}` : shot.text;
}

/** The three sentences of `otherwise`, for a skin to show and speak one at a time. */
export function otherwiseSentences(replay: Replay): string[] {
  return splitSentences(replay.otherwise.text).map((s) => s.text.trim());
}

export interface Pose {
  arrangement?: { track: FormationTrack; u: number };
  route?: GeoPoint[];
  leg?: number;
  position: GeoPoint;
  /** The two ends of its line, when drawn up in line. */
  front?: [GeoPoint, GeoPoint];
  /** Compass bearing it last moved on (0 north, 90 east). */
  headingDeg: number;
}

/** OFF: not on the field (not yet come, or gone). The `ReplayEnd`s are final. */
export type ForceStatus = 'OFF' | 'FORMED' | 'ROUTED' | ReplayEnd;

/** Men lost in one blow: the share of the force between `lo` and `hi` fell between pose `a` and pose `b`. */
export interface FallenBand {
  timing: { shot: number; start: number; end: number };
  hi: number;
  lo: number;
  a: Pose;
  b: Pose;
  /** Lost on the water: foundered or sunk, with nothing left to lie where it fell. */
  afloat?: boolean;
  /** Fell while standing in square, or while riding among squares: they lie where that put them. */
  squares?: ForceMoment['squares'];
  amid?: SquareHost[];
}

/** A force standing in squares, as horse riding among them needs to know it: where it stood and how many squares. */
export interface SquareHost {
  forceId: string;
  pose: Pose;
  count?: number;
}

export interface ForceMoment {
  /** Last intact line for the transition into a rout, discarded after the event. */
  breakingFrom?: Pose;
  /** Event time for stride and dressing the ranks at a halt. */
  motion?: { progress: number; seconds: number };
  rally?: number;
  force: ReplayForce;
  status: ForceStatus;
  /** How far the change into `status` has run in this shot, 0 to 1 (a rout spreading, a ship going down); 1 once settled. */
  change: number;
  pose: Pose;
  /** Share of its starting strength still standing, 0 to 1. */
  fraction: number;
  /** True while `fraction` of its strength is a number the sources bear out: no loss has yet been given only as a severity. */
  exact: boolean;
  bands: FallenBand[];
  /** 0 to 1: coming onto the field or leaving it. */
  presence: number;
  /** Set while it is moving in this instant. */
  pace?: ReplayPace | 'ROUT';
  /** The shot (index in the replay's order) in which it ended as a force, once it has. */
  endedAt?: number;
  /** The work it is in: its men line the trench or lie in the holes. */
  cover?: string;
  /**
   * In squares against cavalry: `among` the forces that formed together, sharing `count` squares between
   * them when a source counts them; `p` is how far the forming has run, 1 once they stand.
   */
  squares?: { count?: number; among: string[]; p: number };
  /** Cavalry only, and only while it is at it: the forces in square it is riding round and between, as they then stand. */
  amid?: SquareHost[];
  /** Set while it is leaving a work at the charge: over the top, in waves. `sortieP` is how far the move has run. */
  sortie?: string;
  sortieP?: number;
  /** Not drawn up but spread over ground this far round its position, in km: dropped wide, landed astray, not yet gathered. */
  scatterKm?: number;
  /** Set while it is coming down by parachute: how far the descent has run, 0 to 1. */
  drop?: number;
  /** In camp: a tent with the party inside. `campP` is how far the pitching has run, 1 once it stands. */
  camped?: boolean;
  campP?: number;
}

/** A camp site: where a party pitched its tent. `struck` once the party has moved on. */
export interface Camp {
  key: string;
  forceId: string;
  at: GeoPoint;
  struck: boolean;
}

/** The track a sledge party, pony string, dog team or motor has left on the snow so far. */
export interface Track {
  forceId: string;
  allegiance: Allegiance;
  points: GeoPoint[];
}

/** One named member of a party, and everything a FALL has said of them so far, in order. */
export interface RosterEntry {
  forceId: string;
  name: string;
  fates: ReplayFate[];
  /** No longer with the party: dead, mortally hurt or taken. */
  gone: boolean;
}

/** A work as it stands at an instant. */
export interface WorkMoment {
  work: ReplayWork;
  /** False until it is dug. */
  built: boolean;
  state: WorkState;
  /** What it was before the change now running, and how far that change has run (1 once settled). */
  was: WorkState | 'ABSENT';
  change: number;
}

/**
 * Ground torn by shellfire. Round `at` out to `radiusKm`, or along `front` to that depth; with `to`
 * the fire crept there. `p` is how much of it has fallen (1 = all, in an earlier shot). Scars last
 * for the rest of the replay.
 */
export interface Scar {
  key: string;
  at?: GeoPoint;
  front?: [GeoPoint, GeoPoint];
  to?: GeoPoint;
  radiusKm: number;
  /** FIRE: the few holes left by aimed fire on a force or a place. */
  weight: BombardWeight | 'FIRE';
  heavy: boolean;
  p: number;
}

/** A cloud of gas hanging where gas shells fell, or a pall of smoke, until the scene ends. */
export interface GasCloud {
  key: string;
  /** Smoke, not gas. */
  smoke?: boolean;
  at: GeoPoint;
  front?: [GeoPoint, GeoPoint];
  radiusKm: number;
  p: number;
}

export interface Trail {
  forceId: string;
  allegiance: Allegiance;
  points: GeoPoint[];
  pace: ReplayPace | 'ROUT';
  /** How much of it has been travelled, 0 to 1. */
  p: number;
}

/** A holding place or a destination as it stands. */
export interface SiteMoment {
  site: ReplaySite;
  /** On the chart yet. */
  open: boolean;
  /** Closed or emptied for good. */
  closed: boolean;
  /** People a source counts there now; undefined when no count is known. */
  held?: number;
  /** The largest count it has had, for a ghost ring that shows what is gone. */
  peak?: number;
  /** People that sources count as sent here so far. */
  received: number;
  /** True once a transport came whose number no source gives: `received` is then a floor. */
  uncounted: boolean;
  /** People that sources count as murdered here by KILL events so far. */
  killed: number;
  /** A source's own total of everyone murdered here, once a COUNT has given one: it stands in place of the running sum. */
  total?: number;
  /** POPULATION: the number a source counts murdered of it, once a COUNT has given one. */
  dead?: number;
  /** True once `held` has come down by this project's subtraction and not by a number a source gives as left. */
  reckoned: boolean;
  /** 0 to 1 while a KILL is happening here in this shot, else 0. */
  killing: number;
  /** 0 to 1 while a transport is arriving in this shot, else 0. */
  arriving: number;
  /** 0 to 1 through the shot it opened or closed in; 1 afterwards. */
  change: number;
}

/**
 * How many people a site's events count as murdered there so far: a source's own total once one is
 * given, else those deported to a killing centre to be murdered plus those a KILL counts.
 */
export function tollOf(x: SiteMoment): number {
  return x.total ?? (x.site.kind === 'KILLING_CENTRE' ? x.received : 0) + x.killed;
}

/** The count as it stands. Every part is a sum of sourced numbers; the sums are this project's. */
export interface Reckoning {
  /** Murdered at killing centres, as counted so far. */
  centres: number;
  /** Murdered in shootings and massacres, as counted so far. */
  shot: number;
  /** Murdered in ghettos and camps, as counted so far. */
  held: number;
  /** Murdered otherwise, once a source gives a figure. */
  other: number;
  /** The ways for which a source's own total now stands in place of the sum of the places told. */
  sourced: KillingMeans[];
  /** A source's own figure for everyone, once a COUNT with no site has given one, and whose it is. */
  overall?: { count: number; text: string };
  /** The larger of the sum and the overall figure. */
  counted: number;
  /** True while some transport or killing told so far had no number: the sum is a floor. */
  floor: boolean;
}

export interface ActiveEvent {
  event: ReplayEvent;
  /** Progress through the event, 0 to 1. */
  p: number;
  /** Position of the event in its shot, so a skin can key effects to it. */
  key: string;
}

export interface ReplayMoment {
  forces: ForceMoment[];
  byId: Map<string, ForceMoment>;
  /** What is happening in this instant: the current shot's events that have begun and not ended. */
  active: ActiveEvent[];
  /** Tracks travelled so far in this scene. */
  trails: Trail[];
  /** Alight until the scene ends. `p` is how long it has burned in the current shot (1 = since an earlier one). */
  burns: { at?: GeoPoint; force?: string; p: number; key: string }[];
  notes: { at: GeoPoint; text: string; key: string }[];
  /** What was dug up, where it was excavated: each stays to the end of the replay. `p` is how long it has been up in the current shot (1 = since an earlier one). */
  finds: { at: GeoPoint; text: string; radiusKm?: number; p: number; key: string }[];
  falls: { name: string; fate: ReplayFate; at: GeoPoint; allegiance?: Allegiance; key: string; force?: string }[];
  /** The running count, up to and including this shot. */
  tally: { label: string; value: string; allegiance: Allegiance }[];
  light: ReplayLight;
  /** Every work of the replay, built or not, as it stands. */
  works: WorkMoment[];
  /** All the ground torn so far, this scene's and every earlier one's. */
  scars: Scar[];
  gas: GasCloud[];
  conditions: ReplayCondition[];
  /** Camp sites so far, and the tracks left on the snow: both last to the end of the replay. */
  camps: Camp[];
  tracks: Track[];
  /** The named members of every force that has them, with what has befallen each. */
  roster: RosterEntry[];
  /** Temperature, wind and surface as last recorded in this scene. */
  elements?: Elements;
  gauges: Gauge[];
  /** Holding places and destinations of a deportation, in the replay's order. */
  sites: SiteMoment[];
  /** The running count of the murdered, when the replay has sites: what its events have counted so far. */
  reckoning?: Reckoning;
  /** Where the tide stands on the replay's shores, 0 (low water) to 1 (high water); undefined when the replay says nothing of it. */
  tide?: number;
  /** Every burst so far: each lasts to the end of the replay. `p` is how far the one now happening has run (1 = in an earlier shot). */
  blasts: Blast[];
  /** The clock of this shot, when it has one, and how many seconds that is after the replay's `zero` (negative: before). */
  clock?: ReplayClock;
  sinceZeroS?: number;
}

/** A bomb's burst over a place. */
export interface Blast {
  key: string;
  at: GeoPoint;
  heightM?: number;
  rings: { radiusKm: number; label: string }[];
  p: number;
}

/** Seconds since 1970 GMT of a moment on a place's clock; undefined when it cannot be read. */
export function clockSeconds(c: ReplayClock): number | undefined {
  const m = /^(-?\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(c.local);
  if (!m) return undefined;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6] ?? 0)) / 1000 - c.offsetMin * 60;
}

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Past this latitude, north or south, a degree of longitude is so short that places are joined across the Pole's own plane. */
const POLAR_LAT = 87;
/** Kilometres from the nearer Pole on a flat plane touching it: good to a part in a thousand within three degrees of it. */
const polarXY = (p: GeoPoint): [number, number] => {
  const r = (90 - Math.abs(p.lat)) * 111.2;
  return [r * Math.sin((p.lon * Math.PI) / 180), r * Math.cos((p.lon * Math.PI) / 180)];
};
const nearPole = (a: GeoPoint, b: GeoPoint) => Math.abs(a.lat) > POLAR_LAT && Math.abs(b.lat) > POLAR_LAT && a.lat * b.lat > 0;
/**
 * The point `t` of the way from one place to another. Close to a Pole the straight line between two places is
 * nothing like a line in latitude and longitude (a walk of two kilometres may cross ninety degrees of longitude),
 * so there it is taken across the Pole's plane.
 */
function lerpGeo(a: GeoPoint, b: GeoPoint, t: number): GeoPoint {
  if (!nearPole(a, b)) return { lat: lerp(a.lat, b.lat, t), lon: lerp(a.lon, b.lon, t) };
  const [ax, ay] = polarXY(a);
  const [bx, by] = polarXY(b);
  const [x, y] = [lerp(ax, bx, t), lerp(ay, by, t)];
  const r = Math.hypot(x, y);
  const lon = r < 1e-6 ? a.lon : (Math.atan2(x, y) * 180) / Math.PI;
  // Written the way nearest the starting longitude, so nothing downstream sees a jump of 360.
  return { lat: Math.sign(a.lat) * (90 - r / 111.2), lon: lon - Math.round((lon - a.lon) / 360) * 360 };
}
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
// Blend up to cruising speed, hold it, then brake. Integrating the velocity
// keeps the joins continuous and the endpoints exact, even on a short shot.
export function travelProgress(pace: ReplayPace | 'ROUT', t: number) {
  if (t <= 0 || t >= 1) return clamp01(t);
  const [start, stop] = ramps[pace];
  const speed = 1 / (1 - (start + stop) / 2);
  const ramp = (x: number) => x*x*x*(1 - x/2);
  if (t < start) return speed * start * ramp(t/start);
  if (t > 1-stop) return 1 - speed * stop * ramp((1-t)/stop);
  return speed * (t - start/2);
}

const ramps: Record<ReplayPace | 'ROUT', [number, number]> = {
  MARCH: [.16, .16], WITHDRAW: [.12, .24], CHARGE: [.62, .045], ROUT: [.04, .58],
  SWIM: [.18, .22], WADE: [.22, .22], CLIMB: [.24, .32], HAUL: [.32, .18],
  SKI: [.24, .34], SAIL: [.28, .28],
};

/** Flat-earth distance in km: fine over a battlefield, good enough over a sea. */
function kmBetween(a: GeoPoint, b: GeoPoint): number {
  if (nearPole(a, b)) {
    const [ax, ay] = polarXY(a);
    const [bx, by] = polarXY(b);
    return Math.hypot(bx - ax, by - ay);
  }
  const x = (b.lon - a.lon) * Math.cos((((a.lat + b.lat) / 2) * Math.PI) / 180);
  const y = b.lat - a.lat;
  return Math.hypot(x, y) * 111.2;
}

function bearing(a: GeoPoint, b: GeoPoint): number {
  // The compass course on leaving `a` for `b` on the sphere: the same as on a flat chart over a battlefield, and right near a Pole too.
  const R = Math.PI / 180;
  const dl = (b.lon - a.lon) * R;
  const x = Math.sin(dl) * Math.cos(b.lat * R);
  const y = Math.cos(a.lat * R) * Math.sin(b.lat * R) - Math.sin(a.lat * R) * Math.cos(b.lat * R) * Math.cos(dl);
  return ((Math.atan2(x, y) * 180) / Math.PI + 360) % 360;
}

/** The point `t` of the way along a line of places, by distance, and the bearing there. */
function along(points: GeoPoint[], t: number): { at: GeoPoint; headingDeg?: number; leg?: number } {
  if (points.length === 1) return { at: points[0]! };
  const legs = points.slice(1).map((p, i) => kmBetween(points[i]!, p));
  const total = legs.reduce((a, b) => a + b, 0);
  if (total === 0) return { at: points[0]! };
  let left = total * clamp01(t);
  for (let i = 0; i < legs.length; i++) {
    if (!legs[i]) continue;
    if (left <= legs[i]! || left - legs[i]! < 1e-9) {
      const k = Math.min(1, left / legs[i]!);
      return { at: lerpGeo(points[i]!, points[i + 1]!, k), leg: i, headingDeg: bearing(points[i]!, points[i + 1]!) };
    }
    left -= legs[i]!;
  }
  return { at: points.at(-1)! };
}

/** When in its shot an event happens, with the defaults for its kind. */
export function eventSpan(e: ReplayEvent): [number, number] {
  const blow = e.kind === 'LOSS' || e.kind === 'ROUT' || e.kind === 'DESTROY' || e.kind === 'FALL' || e.kind === 'RALLY';
  const start = e.start ?? (blow ? 0.5 : 0);
  const end = e.end ?? 1;
  return [start, Math.max(end, start + 0.001)];
}

interface State {
  forces: Map<string, ForceMoment>;
  trails: Trail[];
  burns: ReplayMoment['burns'];
  notes: ReplayMoment['notes'];
  finds: ReplayMoment['finds'];
  falls: ReplayMoment['falls'];
  tally: ReplayMoment['tally'];
  active: ActiveEvent[];
  works: Map<string, WorkMoment>;
  scars: Scar[];
  gas: GasCloud[];
  camps: Camp[];
  tracks: Map<string, Track>;
  roster: RosterEntry[];
  gauges: Gauge[];
  sites: Map<string, SiteMoment>;
  overall?: { count: number; text: string };
  byMeans: Partial<Record<KillingMeans, number>>;
  blasts: Blast[];
}

/** Kinds that leave a track behind them. */
const TRACKED = new Set(['SLEDGE_PARTY', 'PONIES', 'DOG_TEAM', 'MOTOR_SLEDGE']);
/** Fates that take a person from the party; the others leave them with it, the worse for it. */
const GONE: ReplayFate[] = ['KILLED', 'MORTALLY_WOUNDED', 'CAPTURED', 'DIED'];

const CRATERING: ReplayWeapon[] = ['ARTILLERY', 'HEAVY_ARTILLERY', 'MORTARS', 'NAVAL_GUNS', 'BOMBS', 'ROCKETS'];
const AFLOAT = new Set(['WARSHIP', 'TRANSPORT', 'LANDING_CRAFT']);

function opening(replay: Replay): State {
  const forces = new Map<string, ForceMoment>();
  for (const f of replay.forces) {
    const at = f.position ?? { lat: 0, lon: 0 };
    // Until it moves it points the way it will first go (a ship lies with her head to her course).
    const first = f.position ? replay.scenes.flatMap((sc) => sc.shots.flatMap((sh) => sh.events)).find((e) => e.force === f.forceId && e.to && (e.kind === 'MOVE' || e.kind === 'LEAVE' || e.kind === 'ROUT')) : undefined;
    const headingDeg = first?.to && kmBetween(at, first.to) > 0 ? bearing(at, first.to) : 0;
    forces.set(f.forceId, { force: f, status: f.position ? 'FORMED' : 'OFF', change: 1, pose: { position: at, front: f.front, headingDeg }, fraction: 1, exact: f.strength !== undefined, bands: [], presence: f.position ? 1 : 0, cover: f.position ? f.into : undefined, scatterKm: f.position ? f.scatterKm : undefined });
  }
  const works = new Map<string, WorkMoment>();
  for (const w of replay.works ?? []) works.set(w.workId, { work: w, built: !w.unbuilt, state: w.state ?? 'INTACT', was: w.state ?? 'INTACT', change: 1 });
  const roster = replay.forces.flatMap((f) => (f.members ?? []).map((name): RosterEntry => ({ forceId: f.forceId, name, fates: [], gone: false })));
  const sites = new Map<string, SiteMoment>();
  for (const x of replay.sites ?? []) sites.set(x.siteId, { site: x, open: !x.unopened, closed: false, held: x.unopened ? undefined : x.held, peak: x.unopened ? undefined : x.held, received: 0, uncounted: false, killed: 0, reckoned: false, killing: 0, arriving: 0, change: 1 });
  return { forces, trails: [], burns: [], notes: [], finds: [], falls: [], tally: [], active: [], works, scars: [], gas: [], camps: [], tracks: new Map(), roster, gauges: [], sites, byMeans: {}, blasts: [] };
}

function copy(s: State): State {
  const forces = new Map<string, ForceMoment>();
  for (const [id, f] of s.forces) forces.set(id, { ...f, bands: [...f.bands], pace: undefined, motion: undefined, breakingFrom: undefined, rally: undefined, change: 1, amid: undefined, squares: f.squares && { ...f.squares, p: 1 }, sortie: undefined, sortieP: undefined, drop: undefined, campP: f.camped ? 1 : undefined });
  const works = new Map<string, WorkMoment>();
  for (const [id, w] of s.works) works.set(id, { ...w, was: w.state, change: 1 });
  return {
    forces,
    works,
    scars: s.scars.map((x) => (x.p === 1 ? x : { ...x, p: 1 })),
    gas: s.gas.map((g) => ({ ...g, p: 1 })),
    trails: s.trails.map((t) => ({ ...t, p: 1 })),
    burns: s.burns.map((b) => ({ ...b, p: 1 })),
    notes: [...s.notes],
    finds: s.finds.map((x) => (x.p === 1 ? x : { ...x, p: 1 })),
    falls: [...s.falls],
    tally: [...s.tally],
    active: [],
    camps: [...s.camps],
    tracks: new Map(s.tracks),
    roster: s.roster.map((r) => ({ ...r, fates: [...r.fates] })),
    gauges: [...s.gauges],
    sites: new Map([...s.sites].map(([id, x]) => [id, { ...x, arriving: 0, killing: 0, change: 1 }])),
    overall: s.overall,
    byMeans: { ...s.byMeans },
    blasts: s.blasts.map((x) => (x.p === 1 ? x : { ...x, p: 1 })),
  };
}

/** Counts people out of a population: our subtraction from a sourced number, never below nothing. */
function takeFrom(x: SiteMoment | undefined, n: number) {
  if (!x || x.site.kind !== 'POPULATION' || x.held === undefined) return;
  x.held = Math.max(0, x.held - n);
  x.reckoned = true;
}

/** What the places told so far add up to, by the way people were murdered there, and whether some killing told had no number. */
function told(sites: Iterable<SiteMoment>) {
  const sum = { KILLING_CENTRES: 0, SHOOTINGS: 0, GHETTOS_AND_CAMPS: 0, OTHER: 0, floor: false };
  for (const x of sites) {
    if (x.site.kind === 'POPULATION') continue;
    sum[x.site.kind === 'KILLING_CENTRE' ? 'KILLING_CENTRES' : x.site.kind === 'SHOOTING_SITE' ? 'SHOOTINGS' : 'GHETTOS_AND_CAMPS'] += tollOf(x);
    if (x.uncounted && x.total === undefined && (x.site.kind === 'KILLING_CENTRE' || x.site.kind === 'SHOOTING_SITE')) sum.floor = true;
  }
  return sum;
}

function reckon(s: State): Reckoning {
  const t = told(s.sites.values());
  // A source's own total for a way of murder stands in place of the sum of the places this telling names, never below it.
  const of = (m: KillingMeans) => Math.max(t[m], s.byMeans[m] ?? 0);
  const [centres, shot, held, other] = [of('KILLING_CENTRES'), of('SHOOTINGS'), of('GHETTOS_AND_CAMPS'), of('OTHER')];
  return { centres, shot, held, other, sourced: Object.keys(s.byMeans) as KillingMeans[], floor: t.floor && !s.overall, overall: s.overall, counted: Math.max(centres + shot + held + other, s.overall?.count ?? 0) };
}

const LOSS_SHARE = { LIGHT: 0.88, HEAVY: 0.62, RUINOUS: 0.3 } as const;

/** Carries its line with it: the same line, about the new place. */
function carried(front: [GeoPoint, GeoPoint] | undefined, from: GeoPoint, to: GeoPoint): [GeoPoint, GeoPoint] | undefined {
  if (!front) return undefined;
  const [dLat, dLon] = [to.lat - from.lat, to.lon - from.lon];
  return [{ lat: front[0].lat + dLat, lon: front[0].lon + dLon }, { lat: front[1].lat + dLat, lon: front[1].lon + dLon }];
}

/**
 * Plays one shot's events onto `s`, as far as `u` (0 to 1) of the way through it.
 * `bands` is false for the look-ahead that places a LOSS's fallen, which needs only poses.
 */
function playShot(s: State, shot: ReplayShot, key: string, u: number, bands: boolean, before?: State): void {
  // Orders hold until the next arrangement. Never mutate the cached pose of a preceding shot.
  for (const track of shot.formations ?? []) {
    const unit = s.forces.get(track.force);
    if (unit) {
      unit.squares = undefined;
      unit.pose = { ...unit.pose, arrangement: { track, u } };
    }
  }
  const events = shot.events.map((event, k) => ({ event, k, span: eventSpan(event) })).sort((a, b) => a.span[0] - b.span[0] || a.k - b.k);
  for (const { event: e, k, span } of events) {
    const [start, end] = span;
    if (u < start) continue;
    const p = clamp01((u - start) / (end - start));
    const ekey = `${key}.${k}`;
    const f = e.force ? s.forces.get(e.force) : undefined;
    const running = u <= end;

    /** A count of squares shared among the forces that formed them, by the length of each one's front (a reconstruction: the sources count the whole). */
    const share = (all: string[], squares: number | undefined, id: string, given: Record<string, number> = {}): number | undefined => {
      if (squares === undefined) return undefined;
      // What a source gives one force is that force's; the others share the rest.
      if (given[id] !== undefined) return given[id];
      const ids = all.filter((x) => given[x] === undefined);
      const count = Math.max(ids.length, squares - Object.values(given).reduce((a, b) => a + b, 0));
      const width = (x: string) => {
        const front = s.forces.get(x)?.pose.front;
        return front ? Math.max(0.05, kmBetween(front[0], front[1])) : 0.2;
      };
      const total = ids.reduce((a, x) => a + width(x), 0);
      // Largest remainders, so the shares add up to the count.
      const exact = ids.map((x) => (count * width(x)) / total);
      const whole = exact.map((v) => Math.max(1, Math.floor(v)));
      const order = exact.map((v, i) => ({ i, r: v - Math.floor(v) })).sort((a, b) => b.r - a.r);
      for (let k = 0; whole.reduce((a, b) => a + b, 0) < count && k < order.length; k++) whole[order[k]!.i]!++;
      return whole[ids.indexOf(id)];
    };
    /** Sends the force along `points`; `frontTo` is its line on arrival. */
    const travel = (m: ForceMoment, points: GeoPoint[], pace: ReplayPace | 'ROUT', frontTo?: [GeoPoint, GeoPoint]) => {
      const eased = travelProgress(pace, p);
      const from = m.pose;
      const here = along(points, eased);
      const origin = points[0]!;
      // Carry the unfolding front through intermediate bends as well.
      const direct = lerpGeo(origin, points.at(-1)!, eased);
      const front = frontTo
        ? // Unfolds into line from wherever it was: from its old line, or out of column.
          carried([lerpGeo(from.front?.[0] ?? origin, frontTo[0], eased), lerpGeo(from.front?.[1] ?? origin, frontTo[1], eased)], direct, here.at)
        : carried(from.front, from.position, here.at);
      m.pose = { position: here.at, front, headingDeg: here.headingDeg ?? from.headingDeg,
        arrangement: from.arrangement, route: points, leg: here.leg };
      if (p < 1) {
        m.pace = pace;
        m.motion = { progress: p, seconds: (end - start) * shotSeconds(shot) };
      }
      if (kmBetween(points[0]!, points.at(-1)!) > 0 || points.length > 2) s.trails.push({ forceId: m.force.forceId, allegiance: m.force.allegiance, points, pace, p: eased });
      // Striking camp: the tent comes down and the site is left behind.
      if (m.camped) {
        m.camped = undefined;
        m.campP = undefined;
        s.camps = s.camps.map((c) => (c.forceId === m.force.forceId && !c.struck ? { ...c, struck: true } : c));
      }
      // What it has covered so far stays on the snow.
      if (TRACKED.has(m.force.kind)) {
        const done = s.tracks.get(m.force.forceId)?.points ?? [];
        const steps = Math.max(1, (points.length - 1) * 6);
        const upTo = Math.floor(eased * steps);
        const fresh: GeoPoint[] = [];
        for (let i = 0; i <= upTo; i++) fresh.push(along(points, i / steps).at);
        if (upTo < steps && eased > 0) fresh.push(here.at);
        s.tracks.set(m.force.forceId, { forceId: m.force.forceId, allegiance: m.force.allegiance, points: [...done, ...fresh] });
      }
    };

    switch (e.kind) {
      case 'ENTER': {
        if (!f || !e.to) break;
        f.status = 'FORMED';
        f.change = 1;
        f.presence = clamp01(p * 3);
        // Out of another force: from wherever that one is at this instant.
        const from = e.from ?? (e.outOf ? s.forces.get(e.outOf)?.pose.position : undefined);
        if (from) {
          f.pose = { position: from, headingDeg: kmBetween(from, e.to) > 0 ? bearing(from, e.to) : f.pose.headingDeg, arrangement: f.pose.arrangement };
          travel(f, [from, ...(e.via ?? []), e.to], 'MARCH', e.front);
        } else f.pose = { position: e.to, front: e.front, headingDeg: f.pose.headingDeg, arrangement: f.pose.arrangement };
        f.cover = e.into && (p >= 1 || !from) ? e.into : undefined;
        f.scatterKm = e.scatterKm;
        if (e.by === 'PARACHUTE' && p < 1) f.drop = p;
        break;
      }
      case 'MOVE': {
        if (!f || !e.to) break;
        // Out of the work it held, and into the next only on arrival.
        if (f.cover && p < 1 && e.pace === 'CHARGE') [f.sortie, f.sortieP] = [f.cover, p];
        f.cover = p >= 1 ? e.into : undefined;
        // It gathers as it goes, unless it is said to arrive still scattered.
        if (f.scatterKm !== undefined || e.scatterKm !== undefined) f.scatterKm = lerp(f.scatterKm ?? 0, e.scatterKm ?? 0, p) || undefined;
        travel(f, [f.pose.position, ...(e.via ?? []), e.to], e.pace ?? 'MARCH', e.front);
        // A body that marches is no longer in square.
        f.squares = undefined;
        break;
      }
      case 'FORM': {
        const ids = e.forces ?? (e.force ? [e.force] : []);
        for (const id of ids) {
          const g = s.forces.get(id);
          if (!g) continue;
          if (g.pose.arrangement) g.pose = { ...g.pose, arrangement: undefined };
          g.squares = e.formation === 'SQUARE' ? { count: share(ids, e.count, id, e.shares), among: ids, p } : undefined;
        }
        break;
      }
      case 'CLASH': {
        // Horse against squares does not close with them: it rides round and between, for as long as the fight lasts.
        if (!running) break;
        const all = (e.forces ?? []).map((id) => s.forces.get(id)).filter((x): x is ForceMoment => !!x);
        const squared = all.filter((x) => x.squares && x.status === 'FORMED');
        if (squared.length === 0) break;
        // Every force that formed with them is part of the same chequer.
        const hosts = [...new Set(squared.flatMap((x) => x.squares!.among))].flatMap((id): SquareHost[] => {
          const g = s.forces.get(id);
          return g?.squares ? [{ forceId: id, pose: g.pose, count: g.squares.count }] : [];
        });
        for (const x of all) if (x.force.kind === 'CAVALRY' && !x.squares) x.amid = hosts;
        break;
      }
      case 'ROUT': {
        if (!f) break;
        f.cover = undefined;
        f.squares = undefined;
        if (p < 1) f.breakingFrom = f.pose;
        f.status = 'ROUTED';
        f.change = p;
        if (e.to) travel(f, [f.pose.position, e.to], 'ROUT');
        f.pose = { ...f.pose, front: undefined };
        break;
      }
      case 'RALLY': {
        if (!f) break;
        if (f.status === 'ROUTED') f.rally = p;
        f.status = 'FORMED';
        f.change = p;
        break;
      }
      case 'LEAVE': {
        if (!f) break;
        f.cover = undefined;
        if (e.to) travel(f, [f.pose.position, e.to], f.status === 'ROUTED' ? 'ROUT' : 'WITHDRAW');
        f.presence = 1 - p;
        if (p >= 1) f.status = 'OFF';
        break;
      }
      case 'DESTROY': {
        if (!f || !e.how) break;
        f.status = e.how;
        f.change = p;
        f.endedAt = Number(key);
        f.cover = e.how === 'DESTROYED' ? undefined : f.cover;
        break;
      }
      case 'LOSS': {
        if (!f) break;
        const hi = f.fraction;
        const lo = Math.min(hi, e.remaining !== undefined && f.force.strength ? clamp01(e.remaining / f.force.strength) : hi * LOSS_SHARE[e.severity ?? 'HEAVY']);
        f.fraction = lerp(hi, lo, p);
        if (e.remaining === undefined) f.exact = false;
        if (bands && before && hi > lo) {
          // Where it stood as the blow began and as it ended, so the fallen lie along the way.
          const [a, b] = [start, end].map((at) => {
            const look = copy(before);
            playShot(look, shot, key, at, false);
            return look.forces.get(f.force.forceId)!.pose;
          }) as [Pose, Pose];
          // In square, or among squares, as the blow fell: looked for at its middle.
          const mid = copy(before);
          playShot(mid, shot, key, (start + end) / 2, false);
          const then = mid.forces.get(f.force.forceId);
          f.bands.push({ hi, lo, a, b, timing: { shot: Number(key), start, end }, squares: then?.squares && { ...then.squares, p: 1 }, amid: then?.amid, afloat: shot.events.some((x) => x.kind === 'MOVE' && x.force === e.force && x.pace === 'SWIM') || AFLOAT.has(f.force.kind) || undefined });
        }
        break;
      }
      case 'FALL': {
        const at = e.at ?? f?.pose.position;
        if (at && e.name && e.fate) s.falls.push({ name: e.name, fate: e.fate, at, allegiance: f?.force.allegiance, key: ekey, force: e.force });
        // On the roster the blow lands once the event has run its course.
        const entry = p >= 1 && e.force ? s.roster.find((r) => r.forceId === e.force && r.name === e.name) : undefined;
        if (entry && e.fate) {
          entry.fates.push(e.fate);
          if (GONE.includes(e.fate)) entry.gone = true;
        }
        break;
      }
      case 'CAMP': {
        if (!f) break;
        if (e.at) f.pose = { ...f.pose, position: e.at, front: undefined };
        f.camped = true;
        f.campP = p;
        if (!s.camps.some((c) => c.key === ekey)) s.camps.push({ key: ekey, forceId: f.force.forceId, at: f.pose.position, struck: false });
        break;
      }
      case 'DETONATE':
        if (e.at) s.blasts.push({ key: ekey, at: e.at, heightM: e.heightM, rings: e.rings ?? [], p });
        break;
      case 'BURN':
        s.burns.push({ at: e.at, force: e.force, p, key: ekey });
        break;
      case 'NOTE':
        if (e.at && e.text) s.notes.push({ at: e.at, text: e.text, key: ekey });
        break;
      case 'FIND':
        if (e.at && e.text) s.finds.push({ at: e.at, text: e.text, radiusKm: e.radiusKm, p, key: ekey });
        break;
      case 'BOMBARD': {
        if (!e.at && !e.front) break;
        const radiusKm = e.radiusKm ?? 0.4;
        if (e.weapon === 'GAS_SHELLS') {
          const from = e.at ?? lerpGeo(e.front![0], e.front![1], 0.5);
          const at = e.to ? lerpGeo(from, e.to, p) : from;
          s.gas.push({ key: ekey, at, front: e.front ? carried(e.front, from, at) : undefined, radiusKm, p });
        } else s.scars.push({ key: ekey, at: e.at, front: e.front, to: e.to, radiusKm, weight: e.weight ?? 'HEAVY', heavy: e.weapon === 'HEAVY_ARTILLERY' || e.weapon === 'NAVAL_GUNS' || e.weapon === 'BOMBS', p });
        break;
      }
      case 'SMOKE': {
        if (!e.at && !e.front) break;
        const at = e.at ?? lerpGeo(e.front![0], e.front![1], 0.5);
        s.gas.push({ key: ekey, smoke: true, at, front: e.front, radiusKm: e.radiusKm ?? 0.4, p });
        break;
      }
      case 'FIRE': {
        // Aimed shellfire leaves its holes too, where the target stood.
        if (!e.weapon || !CRATERING.includes(e.weapon)) break;
        const on = e.at ?? (e.target ? s.forces.get(e.target) : undefined);
        if (!on) break;
        const land = 'lat' in on ? on : AFLOAT.has(on.force.kind) || on.force.kind === 'AIRCRAFT' || on.force.kind === 'GLIDERS' || on.pace === 'SWIM' ? undefined : on.pose;
        if (land && 'lat' in land) s.scars.push({ key: ekey, at: land, radiusKm: 0.25, weight: 'FIRE', heavy: e.weapon === 'HEAVY_ARTILLERY', p });
        else if (land) s.scars.push({ key: ekey, at: land.front ? undefined : land.position, front: land.front, radiusKm: 0.2, weight: 'FIRE', heavy: e.weapon === 'HEAVY_ARTILLERY', p });
        break;
      }
      case 'WRECK':
      case 'DIG': {
        const w = e.work ? s.works.get(e.work) : undefined;
        if (!w) break;
        const next = e.state ?? 'INTACT';
        if (w.state !== next || !w.built) {
          w.was = w.built ? w.state : 'ABSENT';
          w.state = next;
          w.built = true;
          w.change = p;
        }
        break;
      }
      case 'OPEN': {
        const x = e.site ? s.sites.get(e.site) : undefined;
        if (x) {
          x.open = true;
          x.change = p;
          if (x.held === undefined) x.held = x.site.held;
          if (x.held !== undefined) x.peak = Math.max(x.peak ?? 0, x.held);
        }
        break;
      }
      case 'CLOSE': {
        const x = e.site ? s.sites.get(e.site) : undefined;
        if (x) {
          x.closed = p >= 1;
          x.change = p;
        }
        break;
      }
      case 'DEPORT': {
        const from = e.site ? s.sites.get(e.site) : undefined;
        const to = e.toSite ? s.sites.get(e.toSite) : undefined;
        // The ring shrinks as the transports leave; the count at the far end grows as they arrive, a little behind.
        const left = easeInOut(clamp01(p / 0.8));
        const come = easeInOut(clamp01((p - 0.2) / 0.8));
        // The ring comes down only to a number a source counts as left: a subtraction of our own would print a figure no source gives.
        if (from && from.held !== undefined && e.remaining !== undefined) from.held = lerp(from.held, e.remaining, left);
        // A whole country's count is the one place a subtraction is made, and skins say that it is ours.
        else if (from && from.site.kind === 'POPULATION' && e.count !== undefined) takeFrom(from, e.count * left);
        if (e.of && e.count !== undefined) takeFrom(s.sites.get(e.of), e.count * left);
        if (to) {
          if (e.count !== undefined) to.received += e.count * come;
          else to.uncounted = true;
          if (running && p > 0.2) to.arriving = Math.max(to.arriving, clamp01((p - 0.2) / 0.8));
        }
        break;
      }
      case 'KILL': {
        const x = e.site ? s.sites.get(e.site) : undefined;
        if (x) {
          const done = easeInOut(p);
          if (e.count !== undefined) x.killed += e.count * done;
          else x.uncounted = true;
          if (running) x.killing = Math.max(x.killing, p);
          if (e.count !== undefined && x.site.kind === 'POPULATION') takeFrom(x, e.count * done);
          if (e.of && e.count !== undefined) takeFrom(s.sites.get(e.of), e.count * done);
        }
        break;
      }
      case 'COUNT': {
        const x = e.site ? s.sites.get(e.site) : undefined;
        const done = easeInOut(p);
        if (!e.site && e.count !== undefined && e.means) s.byMeans[e.means] = lerp(s.byMeans[e.means] ?? told(s.sites.values())[e.means], e.count, done);
        else if (!e.site && e.count !== undefined) s.overall = { count: lerp(s.overall?.count ?? reckon(s).counted, e.count, done), text: e.text ?? '' };
        else if (x && x.site.kind === 'POPULATION') {
          if (e.remaining !== undefined && x.held !== undefined) { x.held = lerp(x.held, e.remaining, done); if (p >= 1) x.reckoned = false; }
          else if (e.count !== undefined && x.held !== undefined && x.peak !== undefined) { x.held = lerp(x.held, Math.max(0, x.peak - e.count), done); x.reckoned = true; x.dead = lerp(x.dead ?? x.peak - x.held, e.count, done); }
        } else if (x) {
          if (e.count !== undefined) x.total = lerp(tollOf(x), e.count, done);
          if (e.remaining !== undefined && x.held !== undefined) x.held = lerp(x.held, e.remaining, done);
        }
        break;
      }
      default:
        break;
    }
    if (running && (e.kind === 'DEPORT' || e.kind === 'KILL' || e.kind === 'COUNT' || e.kind === 'RING' || e.kind === 'BOMBARD' || e.kind === 'WRECK' || e.kind === 'DIG' || e.kind === 'FIRE' || e.kind === 'CLASH' || e.kind === 'HOLD' || e.kind === 'ILLUMINATE' || e.kind === 'LOSS' || e.kind === 'DESTROY' || e.kind === 'ROUT' || e.kind === 'FALL' || e.kind === 'BURN' || e.kind === 'SMOKE' || e.kind === 'DETONATE'))
      s.active.push({ event: e, p, key: ekey });
  }
  for (const g of shot.gauges ?? []) {
    const i = s.gauges.findIndex((x) => x.label === g.label);
    if (g.clear) {
      if (i >= 0) s.gauges.splice(i, 1);
    } else if (i >= 0) s.gauges[i] = g;
    else s.gauges.push(g);
  }
  for (const t of shot.tally ?? []) {
    const i = s.tally.findIndex((x) => x.label === t.label);
    if (i >= 0) s.tally[i] = t;
    else s.tally.push(t);
  }
}

/** The state after each whole shot, worked out once per replay. */
const settled = new WeakMap<Replay, { shots: FlatShot[]; after: State[] }>();

function settle(replay: Replay) {
  let hit = settled.get(replay);
  if (!hit) {
    const shots = flattenReplay(replay);
    const after: State[] = [];
    let s = opening(replay);
    for (const fs of shots) {
      const before = startOf(s, fs, shots);
      const next = copy(before);
      playShot(next, fs.shot, String(fs.index), 1, true, before);
      after.push(next);
      s = next;
    }
    hit = { shots, after };
    settled.set(replay, hit);
  }
  return hit;
}

/** The state a shot begins from: the one before it, less what belonged to an earlier scene. */
function startOf(prev: State, fs: FlatShot, shots: FlatShot[]): State {
  const s = copy(prev);
  if (fs.index > 0 && shots[fs.index - 1]!.sceneIndex !== fs.sceneIndex) {
    s.trails = [];
    s.burns = [];
    s.notes = [];
    s.falls = [];
    s.gas = [];
    s.gauges = [];
  }
  return s;
}

/** Where the tide stands `u` of the way through a shot: from where the last word on it left it, to this shot's own. */
function tideAt(shots: FlatShot[], fs: FlatShot, u: number): number | undefined {
  let before: number | undefined;
  for (let i = 0; i < fs.index; i++) {
    const x = shots[i]!;
    if (x.shotIndex === 0 && x.scene.tide !== undefined) before = x.scene.tide;
    if (x.shot.tide !== undefined) before = x.shot.tide;
  }
  if (fs.shotIndex === 0 && fs.scene.tide !== undefined) before = fs.scene.tide;
  const after = fs.shot.tide ?? before;
  if (after === undefined) return undefined;
  return lerp(before ?? after, after, clamp01(u));
}

/** The elements as last recorded in this scene, up to and including this shot. */
function elementsAt(shots: FlatShot[], fs: FlatShot): Elements | undefined {
  for (let i = fs.index; i >= 0 && shots[i]!.sceneIndex === fs.sceneIndex; i--) if (shots[i]!.shot.elements) return shots[i]!.shot.elements;
  return undefined;
}

function sinceZero(replay: Replay, c: ReplayClock | undefined): number | undefined {
  const [z, t] = [replay.zero ? clockSeconds(replay.zero) : undefined, c ? clockSeconds(c) : undefined];
  return z === undefined || t === undefined ? undefined : t - z;
}

/** Everything on the field at `u` (0 to 1) of the way through shot `index`. */
export function momentAt(replay: Replay, index: number, u: number): ReplayMoment {
  const { shots, after } = settle(replay);
  const fs = shots[Math.max(0, Math.min(shots.length - 1, index))]!;
  const before = startOf(fs.index > 0 ? after[fs.index - 1]! : opening(replay), fs, shots);
  const s = copy(before);
  playShot(s, fs.shot, String(fs.index), clamp01(u), true, before);
  return {
    forces: replay.forces.map((f) => s.forces.get(f.forceId)!),
    byId: s.forces,
    active: s.active,
    trails: s.trails,
    burns: s.burns,
    notes: s.notes,
    finds: s.finds,
    falls: s.falls,
    tally: s.tally,
    light: fs.scene.light ?? 'DAY',
    works: [...s.works.values()],
    scars: s.scars,
    gas: s.gas,
    conditions: fs.shot.conditions ?? fs.scene.conditions ?? [],
    camps: s.camps,
    tracks: [...s.tracks.values()],
    roster: s.roster,
    elements: elementsAt(shots, fs),
    gauges: s.gauges,
    sites: [...s.sites.values()],
    reckoning: replay.sites ? reckon(s) : undefined,
    tide: tideAt(shots, fs, u),
    blasts: s.blasts,
    clock: fs.shot.clock,
    sinceZeroS: sinceZero(replay, fs.shot.clock),
  };
}

/** The field as the replay opens, before any shot. */
export function openingMoment(replay: Replay): ReplayMoment {
  const s = opening(replay);
  return { forces: replay.forces.map((f) => s.forces.get(f.forceId)!), byId: s.forces, active: [], trails: [], burns: [], notes: [], finds: [], falls: [], tally: [], light: replay.scenes[0]?.light ?? 'DAY', works: [...s.works.values()], scars: [], gas: [], conditions: replay.scenes[0]?.shots[0]?.conditions ?? replay.scenes[0]?.conditions ?? [], camps: [], tracks: [], roster: s.roster, gauges: [], sites: [...s.sites.values()], tide: replay.scenes[0]?.tide, blasts: [] };
}

/**
 * The places a shot is about, for a skin to frame: where the forces its events
 * name stand as it begins and as it ends, and every place the events name.
 * With no events, every force on the field.
 */
export function shotExtent(replay: Replay, index: number): GeoPoint[] {
  const { shots } = settle(replay);
  const fs = shots[index];
  if (!fs) return [];
  const [a, b] = [momentAt(replay, index, 0), momentAt(replay, index, 1)];
  const ids = new Set<string>();
  const points: GeoPoint[] = [];
  for (const e of fs.shot.events) {
    for (const id of [e.force, e.target, e.kind === 'ENTER' ? undefined : e.outOf, ...(e.forces ?? [])]) if (id) ids.add(id);
    // A bombardment is framed by where it falls, not by where it comes from.
    for (const p of [e.to, e.kind === 'BOMBARD' ? undefined : e.from, e.at, ...(e.via ?? []), ...(e.front ?? [])]) if (p) points.push(p);
    const work = e.work ? replay.works?.find((w) => w.workId === e.work) : undefined;
    if (work) points.push(...(work.path ?? work.paths?.flat() ?? (work.position ? [work.position] : [])));
    for (const id of [e.site, e.toSite]) {
      const site = id ? replay.sites?.find((x) => x.siteId === id) : undefined;
      if (site) points.push(site.position);
    }
  }
  const standing = (m: ReplayMoment, only: boolean) => m.forces.filter((f) => f.status !== 'OFF' && (!only || ids.has(f.force.forceId))).flatMap((f) => [f.pose.position, ...(f.pose.front ?? [])]);
  const named = [...standing(a, true), ...standing(b, true), ...points];
  return named.length > 0 ? named : standing(b, false);
}
