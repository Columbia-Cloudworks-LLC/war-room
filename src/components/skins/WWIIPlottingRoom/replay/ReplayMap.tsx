import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Allegiance, DiagramMark, FactionBriefing, ForceKind, GeoPoint, Replay, ReplayCondition, ReplayFate, ReplayFrame, TheaterId } from '../../../../types/briefing';
import { flattenReplay, momentAt, openingMoment, shotExtent, peopleAt, tollOf, type ForceMoment, type ReplayMoment } from '../../../../lib/replay';
import { BASEMAPS } from '../basemaps';
import { free, inside, textBox, textWidth, type Box } from '../labels';
import { createProjection, graticuleFor, type Camera, type View } from '../projection';
import { landCoverage, useBackdrop } from '../staging/Backdrop';
import { ChartFurniture, FURNITURE, locatorUseful } from '../staging/Furniture';
import { useEased } from '../useCamera';
import { landscapes, LandscapeLayer } from './landscape';
import { direction } from './direction';
import { Ground } from '../staging/Ground';
import { PlaceMark, usePlaces, useTerrain } from '../staging/TerrainLayer';
import { ShoreMark, WorkGlyph, workKeys, WorkMark } from '../staging/Works';
import { lineLength, type XY } from '../works';
import { chartOf, exhibitWidth } from './cuts';
import { EXPEDITION } from './expedition';
import { Field, type Drawn } from './field';
import { cavalryRuns } from './cavalry';
import { FATE_WORD, Instruments, INSTRUMENTS_W, instrumentsHeight } from './Instruments';
import { AbroadSheet, PeopleStrip, peopleBox } from './People';
import { RECKONING_W, ReckoningPanel, reckoningHeight } from './Reckoning';
import type { ReplaySound } from './sound';
import { audienceView } from './audienceView';

/**
 * The chart the replay is played on: the briefing's own ground (the same canvas, terrain and
 * backdrop), with the forces and their fighting on a second canvas over it and the lettering in
 * SVG over that. The camera is directed, not driven: each shot has a frame, and the chart flies
 * from the last to the next as the shot opens. Owns no facts: everything shown is in `replay`.
 */

interface Props {
  editRoute?: number;
  onPick?: (point: GeoPoint, spanKm: number) => void;
  briefing: FactionBriefing;
  replay: Replay;
  /** Index into the replay's shots in order, or -1 before the first. */
  shot: number;
  /** Seconds into the shot, and how long its movement lasts. */
  t: number;
  seconds: number;
  playing: boolean;
  /** Changes whenever the replay jumps, so nothing is eased across the jump. */
  jump: number;
  sound: ReplaySound | null;
  /** The chart this map shows: the telling may cut between several. */
  theaterId: TheaterId;
  /** The outgoing chart of a cut, fading over the next: no sound, no legend, no instruments. */
  simplified?: boolean;
  ghost?: boolean;
  ended?: boolean;
}

/** Travel in projected space, especially over the pole. On a long pan
 * pull back to show the intervening ground before settling on the target.
 * Weight the pan toward the wider view so close-ups don't whip sideways. */
function flight(proj: ReturnType<typeof createProjection>, from: Camera, to: Camera, w: number, h: number, seconds: number) {
  if (seconds <= 0) return from;
  const view = proj.view(from,w,h);
  const [x,y] = proj.screen(to,view);
  const dx = x-w/2, dy = y-h/2;
  const ratio = to.zoom/from.zoom;
  const distance = Math.hypot(dx,dy)*Math.min(1,ratio)/Math.max(1,Math.min(w,h));
  const duration = Math.min(2.2, .85 + .65*Math.log1p(distance) + .32*Math.abs(Math.log(ratio)));
  if (seconds >= duration || (!distance && ratio === 1)) return to;
  const t = seconds/duration;
  const u = t*t*(3-2*t);
  // Integrate inverse zoom to keep the speed across the screen even.
  const pan = Math.abs(ratio-1) < 1e-6 ? u : (1-ratio**(-u))/(1-1/ratio);
  const lift = 4*u*(1-u)*Math.max(0,distance-.55)*.7;
  const zoom = from.zoom * ratio**u / (1+lift);
  return { ...proj.unproject(w/2+dx*pan,h/2+dy*pan,view), zoom };
}
const HALO = { paintOrder: 'stroke', stroke: 'var(--color-sea)', strokeWidth: 3, strokeLinejoin: 'round' } as const;
const COLOR: Record<Allegiance, string> = { FRIENDLY: 'var(--color-friendly)', ENEMY: 'var(--color-enemy)', NOTIONAL: 'var(--color-notional)', NEUTRAL: 'var(--color-neutral)' };

const STATUS_WORD: Partial<Record<ForceMoment['status'], string>> = { ROUTED: 'broken', DESTROYED: 'destroyed', SURRENDERED: 'surrendered', CAPTURED: 'taken', SUNK: 'sunk', DISPERSED: 'dispersed', ABANDONED: 'abandoned', PERISHED: 'perished' };
/** What befalls a man that leaves him with his party: shown on the roster and as a word by the party, never as a mark on the ground. */
const AILMENTS = new Set<ReplayFate>(['INJURED', 'FROSTBITTEN', 'SICK', 'SNOW_BLIND']);

const CONDITION_WORD: Record<ReplayCondition, string> = { SNOW_LYING: 'Snow on the ground', SNOWFALL: 'Snow falling', RAIN: 'Rain', FOG: 'Fog', MUD: 'Mud', ROUGH_SEA: 'A sea running', OVERCAST: 'Overcast', BLIZZARD: 'Blizzard', DRIFT: 'Drift', BLACK_RAIN: 'Black rain' };

/** A burst: the chart whitens at once and comes back over this long (seconds); the rings then grow out over RING_S. */
const FLASH_S = 1.7;
const RING_DELAY_S = 0.9;
const RING_S = 3.4;
/** The rumble comes this long after the flash: nothing is heard at the instant. */
const RUMBLE_S = 3.2;
/** How far the cloud spreads in plan, in km: a reconstruction, not a measurement, and the legend says so. */
const CLOUD_KM = 2.2;
const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

const count = (n: number) => Math.round(n).toLocaleString('en-GB');

/** What each kind of force is called in the key, in the order the key lists them. */
const KIND_WORD: Partial<Record<ForceKind, string>> = { INFANTRY: 'Foot', CAVALRY: 'Horse', ARTILLERY: 'Guns', ARMOUR: 'Armour', WARSHIP: 'Warships', TRANSPORT: 'Transports', LANDING_CRAFT: 'Landing craft', AIRCRAFT: 'Aircraft', GLIDERS: 'Gliders', PEOPLE: 'People', ANIMALS: 'Animals' };

/** A find is neither side's: the colour of bone. */
const FIND_COLOR = '#e9dfc4';

/** Kinds that do not fight: where a replay has no others, nobody "fell" in it. */
const PEACEFUL = new Set<string>(['SLEDGE_PARTY', 'PONIES', 'DOG_TEAM', 'MOTOR_SLEDGE', 'PEOPLE', 'ANIMALS']);

/**
 * A skull on black: a square for a killing centre or a camp where a killing is counted, a disc for a
 * place where people were shot. It is on no other mark, so it means one thing.
 */
function SkullMark({ round, dim }: { round?: boolean; dim?: boolean }) {
  const paper = dim ? 'var(--color-paper-dim)' : 'var(--color-paper)';
  return (
    <g>
      {round ? <circle r="9" fill="#0b0c0a" stroke={paper} strokeWidth="1.4" /> : <rect x="-8.5" y="-8.5" width="17" height="17" fill="#0b0c0a" stroke={paper} strokeWidth="1.4" />}
      <path d="M-5.2 -0.6a5.2 5.2 0 1 1 10.4 0v2.3h-1.9v3.1h-6.6v-3.1h-1.9z" fill={paper} />
      <circle cx="-2.1" cy="-0.9" r="1.45" fill="#0b0c0a" />
      <circle cx="2.1" cy="-0.9" r="1.45" fill="#0b0c0a" />
      <path d="M0 1l0.9 1.5h-1.8zM-1.1 3.2v1.6M1.1 3.2v1.6" fill="#0b0c0a" stroke="#0b0c0a" strokeWidth="0.6" />
    </g>
  );
}

/** Ash grey, for the halo at a killing centre. */
const ASH = '#9c9c96';
/** A ring whose area is the number of people: 450,000 is about 28 px, and nothing under 3. */
const siteRadius = (held: number) => Math.max(3, Math.sqrt(held / 1000) * 1.32);
/** A count of people, to the nearest thousand while it is changing. */
const people = (n: number, moving: boolean) => (moving ? Math.round(n / 1000) * 1000 : Math.round(n)).toLocaleString('en-GB');
/** The point `u` (0 to 1) of the way along a line of screen points. */
function alongPx(pts: [number, number][], u: number): [number, number] {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i]![0], p[1] - pts[i]![1]));
  let d = u * lens.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lens.length; i++) {
    const len = lens[i]!;
    if (d <= len || i === lens.length - 1) {
      const t = len > 0 ? Math.min(1, d / len) : 0;
      return [pts[i]![0] + (pts[i + 1]![0] - pts[i]![0]) * t, pts[i]![1] + (pts[i + 1]![1] - pts[i]![1]) * t];
    }
    d -= len;
  }
  return pts[0]!;
}

export function ReplayMap({ briefing, replay, shot, t, seconds, playing, jump, sound: given, theaterId, simplified = false, ghost = false, ended = false, onPick, editRoute }: Props) {
  const sound = ghost ? null : given;
  const base = BASEMAPS[theaterId];
  const proj = useMemo(() => createProjection(base), [base]);
  const wrap = useRef<HTMLDivElement>(null);
  const shaker = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1000, h: 640 });
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setSize({ w: Math.max(1, entry.contentRect.width), h: Math.max(1, entry.contentRect.height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { w, h } = size;
  const terrain = useTerrain(theaterId);
  const morePlaces = usePlaces(theaterId);
  const calm = useMemo(() => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, []);

  // Where the camera rests for each shot.
  const shots = useMemo(() => flattenReplay(replay), [replay]);
  const cavalry = useMemo(() => cavalryRuns(replay, shots), [replay, shots]);
  const reserveFor = useCallback((exhibitId: string | undefined) => (exhibitId && briefing.exhibits?.some((x) => x.exhibitId === exhibitId) ? exhibitWidth(w) + 24 : 0), [briefing, w]);
  const script = direction[theaterId];
  // Sample one envelope for the whole maneuver. A moving lead formation must
  // never drag the other flank or the return leg out of the frame.
  const groups = useMemo(() => shots.map(fs => {
    const ids = script?.cues[fs.index]?.ensemble;
    if (!ids || fs.shot.reveals?.length) return [];
    const points: GeoPoint[] = [];
    for (const e of fs.shot.events) {
      if (!e.force || !ids.includes(e.force)) continue;
      if (e.to) points.push(e.to);
      points.push(...(e.via ?? []));
    }
    for (const u of [0,.5,1]) {
      for (const f of momentAt(replay,fs.index,u).forces) {
        if (ids.includes(f.force.forceId) && f.presence>0)
          points.push(...(f.pose.front ?? [f.pose.position]));
      }
    }
    return points;
  }),[shots,script,replay]);
  const contacts = useMemo(() => shots.map(fs => {
    const cue = script?.cues[fs.index];
    if (!cue?.contact || !cue.ensemble || fs.shot.reveals?.length) return [];
    return cue.contact.slice(1).flatMap(p =>
      momentAt(replay,fs.index,p).forces.flatMap(f =>
        cue.ensemble!.includes(f.force.forceId) && f.presence>0 ? f.pose.front ?? [f.pose.position] : []));
  }),[shots,script,replay]);
  const frames = useMemo(() => {
    const norm = Math.sqrt((w * h) / (1000 * 640));
    /** The zoom at which `km` of ground spans `px` of chart. */
    const zoomFor = (km: number, px: number) => px / ((km / 111.2) * proj.scale * norm);
    const framed = (f: ReplayFrame, ww: number): Camera => ({ ...f.center, zoom: zoomFor(f.spanKm, Math.min(ww * (simplified ? 0.72 : 0.94), h * 0.94)) });
    // A shot is framed by what it names on this chart: a force far off on another sheet is not in its picture.
    const { west, east, south, north } = base.bounds;
    const [padX, padY] = [(east - west) * 0.5, (north - south) * 0.5];
    const onSheet = (p: GeoPoint) => p.lat >= south - padY && p.lat <= north + padY && ((p.lon >= west - padX && p.lon <= east + padX) || (p.lon + 360 >= west - padX && p.lon + 360 <= east + padX));
    // Only a telling that cuts between charts leaves out what lies on another sheet; a replay on one chart frames all it names, as before.
    const cutting = replay.scenes.some((sc) => sc.theaterId !== undefined || sc.offChart);
    const fitted = (all: GeoPoint[], w: number): Camera => {
      const points = cutting ? all.filter(onSheet) : all;
      if (points.length === 0) return proj.frame(w, h);
      const probe = proj.view({ ...points[0]!, zoom: 1 }, w, h);
      const xy = points.map((p) => proj.screen(p, probe));
      const [x0, x1] = [Math.min(...xy.map((p) => p[0])), Math.max(...xy.map((p) => p[0]))];
      const [y0, y1] = [Math.min(...xy.map((p) => p[1])), Math.max(...xy.map((p) => p[1]))];
      const centre = proj.unproject((x0 + x1) / 2, (y0 + y1) / 2, probe);
      const [mx, my] = [Math.min(150, w * 0.22), Math.min(120, h * 0.22)];
      // Never closer than a few hundred metres across: a single place is not a frame.
      const zoom = Math.min((w - mx * 2) / Math.max(1, x1 - x0), (h - my * 2) / Math.max(1, y1 - y0), zoomFor(0.35, Math.min(w, h)));
      return { ...centre, zoom };
    };
    const each = shots.map((fs) => {
      if (chartOf(briefing, fs.scene) !== theaterId) return proj.frame(w, h);
      const frame = fs.shot.frame ?? fs.scene.frame;
      // A paper laid beside the telling takes the left of the chart: the shot is framed in what is left.
      const reserve = reserveFor(fs.shot.exhibit);
      const ww = Math.max(220, w - reserve);
      let cam = frame ? framed(frame, ww) : fitted(shotExtent(replay, fs.index), ww);
      const focus = script?.cues[fs.index]?.site;
      const site = focus && landscapes[theaterId]?.sites[focus[0]];
      if (site && focus && !fs.shot.reveals?.length) cam = framed({center:site,spanKm:focus[1]},ww);
      const group = groups[fs.index];
      if (group?.length) {
        const all = fitted(group,ww);
        // Don't magnify a small contact into an unrecognisable close-up.
        cam = { ...all, zoom: Math.min(cam.zoom*1.18,all.zoom*.94) };
      }
      if (reserve > 0) cam = { ...proj.unproject(w / 2 - reserve / 2, h / 2, proj.view(cam, w, h)), zoom: cam.zoom };
      // On a polar sheet every longitude is written the way nearest the theater's middle, so the camera never swings round the Pole.
      return proj.near(cam, base.origin);
    });
    // Before the first shot: the opening ground from a little further back.
    const first = each[0] ?? proj.frame(w, h);
    const close = contacts.map((points,i) => {
      if (!points.length || shots[i]?.shot.exhibit) return;
      const frame = fitted(points,w);
      return {...frame,zoom:Math.min(frame.zoom*.81,each[i]!.zoom*2.25)};
    });
    return { each, close, opening: { ...first, zoom: first.zoom * 0.62 } };
  }, [shots, replay, proj, base, w, h, briefing, theaterId, reserveFor, simplified, groups, contacts, script]);

  const art = landscapes[theaterId];

  const primaryFriendly = replay.forces.some(f=>script?.standards[f.forceId]==='france' && f.allegiance==='FRIENDLY');
  const cue = script?.cues[shot];
  const u = shot < 0 ? 0 : Math.min(1, t / Math.max(0.1, seconds));
  const target = shot < 0 ? frames.opening : (frames.each[shot] ?? frames.opening);
  // Within one chart the camera flies from the last frame; a cut from another chart (or from none) lands at once.
  const sameChart = shot > 0 && chartOf(briefing, shots[shot - 1]?.scene) === theaterId;
  const from = shot <= 0 ? frames.opening : sameChart ? (frames.each[shot - 1] ?? frames.opening) : target;
  const drift = (i:number,p:number) => {
    const move = script?.cues[i]?.move;
    return calm || !move ? 1 : 1 - .14 * (move==='push' ? 1-p : p);
  };
  const lastFrame = {...from,zoom:from.zoom*drift(shot-1,1)};
  let nextFrame = {...target,zoom:target.zoom*drift(shot,u*u*(3-2*u))};
  const close = frames.close[shot];
  if (close && cue?.contact && !calm) {
    const [start,settle,release] = cue.contact;
    const p = Math.max(0, Math.min(1,(u-start)/(settle-start),(1-u)/(1-release)));
    const k = p*p*(3-2*p);
    const end = proj.screen(close,proj.view(nextFrame,w,h));
    nextFrame = {
      ...proj.unproject(w/2+k*(end[0]-w/2),h/2+k*(end[1]-h/2),proj.view(nextFrame,w,h)),
      zoom:nextFrame.zoom*(close.zoom/nextFrame.zoom)**k,
    };
  }
  // Settle before the first exchange. Keep the camera still through paired charges.
  const firstContact = shots[shot]?.shot.events.find(e => e.kind==='CLASH' || e.kind==='FIRE');
  const arrival = cue?.ensemble ? Math.min(1.9,Math.max(.95,(firstContact?.start ?? .2)*seconds)) : 0;
  const directed = shot < 0 || calm || from === target ? target :
    flight(proj,lastFrame,nextFrame,w,h,arrival ? 2.2*t/arrival : Math.max(0,t-(cue?.hold ?? 0)) / (script ? 1.45 : 1));
  // Let the last chart recede with the closing text. Leave the replay clock and seeking untouched.
  const pullback = useEased(ended && !calm ? 0.24 : 0, 2300);
  const camera = ended ? { ...directed, zoom: directed.zoom * (1 - pullback) } : directed;
  const view: View = proj.view(camera, w, h);
  const at = (p: GeoPoint) => proj.screen(p, view);
  const kmToPx = (km: number) => proj.kmToPx(km, view);

  const moment: ReplayMoment = shot < 0 ? openingMoment(replay) : audienceView(momentAt(replay, shot, u), shots[shot]?.shot.reveals, u);
  const featured = cue?.routes ?? (cue?.trace ? [cue.trace] : []);
  // Trails carry eased progress and the actual via points of the current leg.
  // A completed charge cannot keep pointing forward through a withdrawal.
  const routes = moment.trails.flatMap(tr => {
    const priority = featured.indexOf(tr.forceId);
    if (priority<0 || tr.p>=1 || tr.pace==='ROUT' || tr.pace==='WITHDRAW' ||
        !moment.byId.get(tr.forceId)?.presence) return [];
    const pts = tr.points.map(at);
    const length = lineLength(pts);
    if (length < 40) return [];
    const drawn = travelled(pts,Math.min(1,tr.p+Math.min(.28,58/length)));
    if (drawn.length<2) return [];
    const a = drawn.at(-2)!, b = drawn.at(-1)!;
    const width = Math.min(priority===0 ? 15 : 11,Math.max(5,length*.065));
    const alpha = Math.min(1,tr.p*14,(1-tr.p)*7)*(priority===0?.78:.62);
    return [{id:tr.forceId, drawn, width, alpha, b, angle:Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI}];
  });
  const edit = editRoute === undefined ? undefined : shots[shot]?.shot.events[editRoute];
  const origin = edit?.force && momentAt(replay,shot,edit.start ?? 0).byId.get(edit.force)?.pose.position;
  const guide = origin && edit?.to ? [origin,...(edit.via ?? []),edit.to].map(at) : [];

  // The ground, as the briefing's chart draws it.
  const { west: lookW, east: lookE, south: lookS, north: lookN } = proj.looking(view, 0);
  const looking = useMemo(() => ({ west: lookW, east: lookE, south: lookS, north: lookN }), [lookW, lookE, lookS, lookN]);
  const backdrop = useBackdrop(terrain, proj.scale, looking);
  const coverage = useMemo(() => landCoverage(base), [base]);
  const graticule = useMemo(() => graticuleFor(looking, proj.curved), [looking, proj]);

  // The most squares each force ever stands in, so the field draws it with men enough for them throughout.
  const [squaresMost, lanesMost] = useMemo(() => {
    const [most, lanes] = [new Map<string, number>(), new Map<string, number>()];
    if (!replay.scenes.some((sc) => sc.shots.some((sh) => sh.events.some((e) => e.kind === 'FORM')))) return [most, lanes];
    for (const fs of shots) {
      for (const f of momentAt(replay, fs.index, 1).forces) if (f.squares?.count) most.set(f.force.forceId, Math.max(most.get(f.force.forceId) ?? 0, f.squares.count));
    }
    for (const [id,runs] of cavalry.runs)
      lanes.set(id,Math.max(...runs.map(r => r.hosts.reduce((n,h) => n+(h.count ?? 3),0))));
    return [most, lanes];
  }, [replay, shots, cavalry]);
  // The fighting: drawn after every render, in step with the ground under it.
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<Field | null>(null);
  if (!field.current) field.current = new Field();
  const last = useRef({ now: 0, jump });
  const extents = useRef(new Map<string, Drawn>());
  const [, settle] = useState(0);
  /** The key to the chart's marks: folded away until asked for. `?key=1` opens it, for screenshots. */
  const [keyOpen, setKeyOpen] = useState(() => new URLSearchParams(window.location.search).get('key') === '1');
  useLayoutEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const [pw, ph] = [Math.max(1, Math.round(w * dpr)), Math.max(1, Math.round(h * dpr))];
    if (el.width !== pw || el.height !== ph) {
      el.width = pw;
      el.height = ph;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const now = performance.now();
    const jumped = last.current.jump !== jump;
    if (jumped) field.current!.clear();
    const dt = playing && !jumped && last.current.now > 0 ? (now - last.current.now) / 1000 : 0;
    last.current = { now, jump };
    const css = getComputedStyle(el);
    const ink = (name: string) => css.getPropertyValue(`--color-${name}`).trim();
    const out = field.current!.draw(ctx, {
      standards: script?.standards,
      ranks: script?.ranks,
      breach: cue?.breach && !shots[shot]?.shot.reveals?.length ? (() => {
        const note=shots[shot]?.shot.events.find(e=>e.kind==='NOTE' && e.at && e.start!==undefined);
        if(note?.at && note.start!==undefined && replay.ground?.marks?.some(m=>m.points.some(p=>p.lat===note.at!.lat && p.lon===note.at!.lon)))
          return {cue:cue.breach,gate:note.at,forced:note.start,u};
      })() : undefined,
      moment,
      at,
      kmToPx,
      w,
      h,
      dt,
      snap: jumped || !playing,
      colors: { FRIENDLY: ink('friendly'), ENEMY: ink('enemy'), NOTIONAL: ink('notional'), NEUTRAL: ink('neutral'), paper: ink('paper'), lamp: ink('lamp'), sea: ink('sea') },
      shores: (replay.shores ?? []).map((sh) => ({ low: sh.lowWater.map(at), high: sh.highWater.map(at) })),
      sound: playing ? sound : null,
      north: proj.northAt(camera),
      northAt: (p) => proj.northAt(p),
      calm,
      high: bombed,
      squaresMost,
      lanesMost,
      cavalry,
      elapsed: cavalry.times[shot]?.(u) ?? -1,
    });
    // The lettering reads each force's extent from the frame before; a still frame is lettered again once it is known.
    const changed = out.drawn.size !== extents.current.size || [...out.drawn].some(([id, d]) => Math.abs((extents.current.get(id)?.rx ?? -99) - d.rx) > 3 || Math.abs((extents.current.get(id)?.ry ?? -99) - d.ry) > 3);
    extents.current = out.drawn;
    if (changed && !playing) settle((n) => n + 1);
    if (shaker.current) {
      const s = out.shake;
      shaker.current.style.transform = s > 0.15 ? `translate(${((Math.random() - 0.5) * s).toFixed(2)}px, ${((Math.random() - 0.5) * s).toFixed(2)}px)` : '';
    }
  });
  useEffect(() => {
    if (!playing) sound?.hush();
  }, [playing, sound]);

  // ---- Lettering: narrative notes first, then forces and other marks, then printed places ----
  const taken: Box[] = [];
  // The instruments of an expedition stand over the chart's top right corner: nothing is lettered under them.
  const parties = replay.forces.filter((f) => f.members?.length);
  // The roster lists a party only while it is on the field: not before it comes on, nor after it has gone home.
  const onField = moment.roster.filter((r) => (moment.byId.get(r.forceId)?.status ?? 'OFF') !== 'OFF');
  const instrumentsH = instrumentsHeight(moment.elements, moment.gauges, onField, new Set(onField.map((r) => r.forceId)).size);
  if (instrumentsH > 0) taken.push({ x0: w - INSTRUMENTS_W - 20, x1: w, y0: 0, y1: instrumentsH + 20 });
  // The people a shot speaks of stand under the act's title; places it names are ringed, on the chart or, off it, on a small sheet of the world.
  const persons = !ghost && replay.people && shot >= 0 ? peopleAt(replay, shot, u) : [];
  const peopleAre = peopleBox(persons);
  if (peopleAre) taken.push({ x0: 0, x1: peopleAre.w + 12, y0: 0, y1: peopleAre.h });
  const { west: bw, east: be, south: bs, north: bn } = base.bounds;
  const ringed = moment.active.flatMap((a) => (a.event.kind === 'RING' && a.event.at ? [{ at: a.event.at, text: a.event.text ?? '', p: a.p, key: a.key }] : []));
  const ringsHere = ringed.filter((x) => x.at.lon >= bw && x.at.lon <= be && x.at.lat >= bs && x.at.lat <= bn);
  const ringsAbroad = ringed.filter((x) => !ringsHere.includes(x));
  const reckoningH = ghost ? 0 : reckoningHeight(moment.reckoning, moment.sites, replay.reckoning);
  if (reckoningH > 0) taken.push({ x0: w - RECKONING_W - 20, x1: w, y0: 0, y1: reckoningH + 20 });
  // The act's heading and clock over the top left, and a paper laid beside the telling: nothing is lettered under them.
  taken.push({ x0: 0, x1: Math.min(w * 0.7, 380), y0: 0, y1: 118 });
  const reserved = shot >= 0 ? reserveFor(shots[shot]?.shot.exhibit) : 0;
  if (reserved > 0) taken.push({ x0: 0, x1: reserved, y0: 0, y1: h });
  // The scale, north and the locator stand in the bottom left corner of what is clear.
  const locator = !simplified && !ghost && locatorUseful(proj, view, w - reserved);
  if (!ghost) taken.push({ x0: reserved, x1: reserved + FURNITURE.inset + FURNITURE.w + 6, y0: h - FURNITURE.inset - FURNITURE.scaleH - (locator ? FURNITURE.locatorH : 0) - 6, y1: h });
  const written: { key: string; x: number; y: number; text: string; color: string }[] = [];
  for (const n of moment.notes) {
    const [x, y] = at(n.at);
    // The closing pullback can bring several notes together. Try both banks of the
    // anchor at a full line's spacing before dropping a label that cannot fit.
    const width = textWidth(n.text, 12.5);
    const centred = Math.min(w - width - 4, Math.max(4, x - width / 2));
    const spot = [0, -22, 22, -44, 44, -66, 66].flatMap(dy =>
      [x + 9, x - 9 - width, centred].map(left => ({ x: left, y: y + 4 + dy }))
    ).find(p => {
      const box = textBox(p.x, p.y, n.text, 12.5);
      return inside(box, w, h) && free(box, taken);
    });
    if (!spot) continue;
    taken.push(textBox(spot.x, spot.y, n.text, 12.5));
    written.push({ key: n.key, ...spot, text: n.text, color: 'var(--color-lamp)' });
  }
  // Everything the shot now being told is about, for the whole of the shot: these are lettered plainly and the rest stand back.
  const told = new Set((shot >= 0 ? (shots[shot]?.shot.events ?? []) : []).flatMap((e) => [e.force, e.target, ...(e.forces ?? [])]).filter((id): id is string => !!id));
  const labels: { f: ForceMoment; x: number; y: number; anchor: 'start' | 'middle' | 'end'; name: string; sub: string; alpha: number }[] = [];
  const centres = new Map<string, [number, number]>();
  for (const f of moment.forces) {
    if (f.status === 'OFF' && f.presence <= 0) continue;
    const c = f.pose.front ? at({ lat: (f.pose.front[0].lat + f.pose.front[1].lat) / 2, lon: (f.pose.front[0].lon + f.pose.front[1].lon) / 2 }) : at(f.pose.position);
    const e = extents.current.get(f.force.forceId);
    if (e && cavalry.runs.get(f.force.forceId)?.some(r => {
      const t = cavalry.times[shot]?.(u) ?? -1;
      return t >= r.start && t <= r.end;
    })) [c[0],c[1]] = [e.x,e.y];
    centres.set(f.force.forceId, c);
    const [rx, ry] = [Math.min(e?.rx ?? 14, 60), Math.min(e?.ry ?? 14, 60)];
    taken.push({ x0: c[0] - rx * 0.6, x1: c[0] + rx * 0.6, y0: c[1] - ry * 0.6, y1: c[1] + ry * 0.6 });
  }
  // Those the shot is about are lettered first; where bodies stand too close to tell apart, the rest go unnamed.
  const about = new Set(moment.active.flatMap((a) => [a.event.force, a.event.target, ...(a.event.forces ?? [])]));
  const moving = (f: ForceMoment) => cue?.ensemble?.includes(f.force.forceId) ? -1 : (about.has(f.force.forceId) || f.pace ? 0 : 1);
  for (const f of [...moment.forces].sort((a, b) => moving(a) - moving(b))) {
    if (simplified && cue?.ensemble && !cue.ensemble.includes(f.force.forceId) && !about.has(f.force.forceId)) continue;
    if (art && kmToPx(1)<65 && !told.has(f.force.forceId) && !about.has(f.force.forceId)) continue;
    if (simplified && labels.length >= (w < 550 ? 3 : 6) && !told.has(f.force.forceId) && !about.has(f.force.forceId)) continue;
    const c = centres.get(f.force.forceId);
    if (!c) continue;
    const [x, y] = c;
    if (x < -40 || x > w + 40 || y < -40 || y > h + 40) continue;
    const e = extents.current.get(f.force.forceId);
    const [rx, ry] = [Math.min(e?.rx ?? 14, 90), Math.min(e?.ry ?? 14, 90)];
    const pole = script?.standards[f.force.forceId] && kmToPx(1)>60 && kmToPx(1)<(script.ranks?.detail[1] ?? 0) ? 32 : 0;
    const word = STATUS_WORD[f.status];
    // What became of a force is lettered through the act it happened in, and not carried into the next.
    if (f.endedAt !== undefined && shot >= 0 && shots[f.endedAt]?.sceneIndex !== shots[shot]?.sceneIndex) continue;
    // Those the roster says are gone are no longer counted with the party.
    const left = moment.roster.filter((r) => r.forceId === f.force.forceId && r.gone).length;
    const still = f.force.strength !== undefined ? Math.max(0, f.force.strength * f.fraction - left) : 0;
    // A party with nobody left is not counted as "0 men".
    const men = f.force.strength !== undefined && f.exact && !word && Math.round(still) > 0 ? `${count(still)} ${f.force.counted ?? 'men'}` : '';
    const sub = word ?? (simplified || (art && !told.has(f.force.forceId)) ? '' : men);
    const name = f.force.label;
    const wide = sub.length > name.length ? sub : name;
    const spots: { x: number; y: number; anchor: 'start' | 'middle' | 'end' }[] = [
      { x, y: y + ry + 13, anchor: 'middle' },
      { x, y: y - Math.max(ry,pole) - (sub ? 17 : 6), anchor: 'middle' },
      { x: x + rx + 6, y: y + 2, anchor: 'start' },
      { x: x - rx - 6, y: y + 2, anchor: 'end' },
      { x: x + rx * 0.7, y: y + ry + 13, anchor: 'start' },
      { x: x - rx * 0.7, y: y - Math.max(ry,pole) - (sub ? 17 : 6), anchor: 'end' },
    ];
    if (script?.ranks?.defenses?.[f.force.forceId] && !f.pace) spots.unshift({x:x-kmToPx(.052)-8,y:y+2,anchor:'end'});
    const boxOf = (s: (typeof spots)[number]): Box => {
      const b = textBox(s.x, s.y, wide, 12, s.anchor);
      return sub ? { ...b, y1: b.y1 + 12 } : b;
    };
    const spot = spots.find((s) => free(boxOf(s), taken) && inside(boxOf(s), w, h));
    if (!spot) continue;
    taken.push(boxOf(spot));
    const gone = f.status === 'DISPERSED' ? 1 - f.change * 0.6 : 1;
    labels.push({ f, ...spot, name, sub, alpha: Math.max(0.35, f.presence) * gone * (told.size > 0 && !told.has(f.force.forceId) ? (art ? .86 : .6) : 1) });
  }
  // ---- A burst: the flash, then the rings, lettered next so a town or a note never takes their words ----
  const here = shots[shot];
  const blasts = moment.blasts.map((b) => {
    const [x, y] = at(b.at);
    const [from, k] = b.key.split('.').map(Number) as [number, number];
    // Seconds since the flash, for a burst in this shot; earlier bursts are long since over.
    const e = from === shot ? here?.shot.events[k] : undefined;
    const since = e ? t - (e.start ?? 0) * seconds : Infinity;
    const grow = since === Infinity ? 1 : easeOut((since - RING_DELAY_S) / RING_S);
    // The cloud stands for the rest of the act it rose in.
    const cloud = shots[from]?.sceneIndex === here?.sceneIndex ? (since === Infinity ? 1 : easeOut((since - 0.3) / 7)) : 0;
    const rings = b.rings.map((r) => ({ ...r, px: kmToPx(r.radiusKm) }));
    return { b, x, y, since, grow, cloud, rings, wide: Math.max(0, ...rings.map((r) => r.px)) };
  });
  const flash = Math.max(0, ...blasts.map(({ since, x, y, wide }) => (since < 0 || since > FLASH_S ? 0 : (since < 0.1 ? since / 0.1 : Math.pow(1 - (since - 0.1) / (FLASH_S - 0.1), 2)) * (x > -w * 0.25 && x < w * 1.25 && y > -h * 0.25 && y < h * 1.25 && wide >= 30 ? 1 : 0))));
  /** On a wide sheet, or with the burst off the frame, the flash is a point of light where it happened. */
  const sparks = blasts.filter(({ since, wide }) => since >= 0 && since < FLASH_S * 1.4 && wide < 30).map(({ b, x, y, since }) => ({ key: b.key, x, y, k: since < 0.1 ? since / 0.1 : Math.pow(1 - (since - 0.1) / (FLASH_S * 1.4 - 0.1), 2) }));
  const ringLabels: { key: string; x: number; y: number; text: string; anchor: 'start' | 'middle' | 'end' }[] = [];
  for (const { b, x, y, grow, rings: full } of blasts) {
    // Lettered where each ring now stands, as it finishes growing.
    const rings = full.map((r) => ({ ...r, px: r.px * grow }));
    if (grow < 0.92) continue;
    // The point under the burst, and its height when a source gives it.
    if (b.heightM !== undefined && Math.max(0, ...rings.map((r) => r.px)) >= 120) {
      const text = `burst ${b.heightM.toLocaleString('en-GB')} m above this point`;
      const spot = [{ x: x + 9, y: y - 7 }, { x: x + 9, y: y + 15 }, { x: x - 9 - text.length * 6, y: y - 7 }, { x: x - 9 - text.length * 6, y: y + 15 }].find((sp) => free(textBox(sp.x, sp.y, text, 11), taken) && inside(textBox(sp.x, sp.y, text, 11), w, h));
      if (spot) {
        taken.push(textBox(spot.x, spot.y, text, 11));
        ringLabels.push({ key: `${b.key}:h`, ...spot, text, anchor: 'start' });
      }
    }
    // Each ring lettered on its edge, at the first bearing where the words are clear of the rest.
    for (const [i, r] of rings.entries()) {
      // Seen from far off the rings are a small mark: their words would only pile up on one another.
      if (r.px < 18 || Math.max(0, ...rings.map((q) => q.px)) < 120) continue;
      const angles = [-90, -60, -120, -30, -150, 0, 180, 30, 150, 60, 120, 90];
      for (const deg of angles) {
        const a = (deg * Math.PI) / 180;
        const [px, py] = [x + Math.cos(a) * r.px, y + Math.sin(a) * r.px];
        const anchor: 'start' | 'middle' | 'end' = Math.abs(Math.cos(a)) < 0.35 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end';
        const [lx, ly] = [px + (anchor === 'start' ? 4 : anchor === 'end' ? -4 : 0), py + (Math.sin(a) < -0.35 ? -5 : Math.sin(a) > 0.35 ? 13 : 4)];
        const box = textBox(lx, ly, r.label, 11, anchor);
        if (!free(box, taken) || !inside(box, w, h)) continue;
        taken.push(box);
        ringLabels.push({ key: `${b.key}:${i}`, x: lx, y: ly, text: r.label, anchor });
        break;
      }
    }
  }
  const bombed = useMemo(() => replay.scenes.some((sc) => sc.shots.some((sh) => sh.events.some((e) => e.kind === 'DETONATE'))), [replay]);
  /** Whether anybody falls in this replay at all: a bombed city's dead are told, never marked. */
  const casualties = useMemo(() => replay.scenes.some((sc) => sc.shots.some((sh) => sh.events.some((e) => e.kind === 'LOSS' || e.kind === 'FALL' || e.kind === 'DESTROY' || e.kind === 'ROUT'))), [replay]);
  // The rumble, a while after the flash; once for each burst each time it is played.
  const rumbled = useRef(new Set<string>());
  const due = blasts.filter(({ since }) => since >= RUMBLE_S && since < RUMBLE_S + 1.2).map(({ b }) => `${jump}:${b.key}`);
  useEffect(() => {
    if (!playing || !sound) return;
    for (const key of due)
      if (!rumbled.current.has(key)) {
        rumbled.current.add(key);
        sound.rumble();
      }
  });

  // Site names are placed before notes, so a note never takes a site's name off the chart.
  // A deportation: holding places as rings (area = the number a source counts there), destinations as squares
  // with the number sources count as sent to them. Nobody is drawn.
  const siteMarks = moment.sites
    .filter((x) => x.open)
    .map((x) => {
      const [x0, y0] = at(x.site.position);
      const holding = x.site.kind === 'GHETTO' || x.site.kind === 'TRANSIT_CAMP' || x.site.kind === 'COMMUNITY' || x.site.kind === 'POPULATION';
      const toll = tollOf(x);
      // The skull stands only where people were murdered in great numbers: a killing centre, a shooting site, a camp once a killing there is counted.
      const skull = x.site.kind === 'KILLING_CENTRE' || x.site.kind === 'SHOOTING_SITE' || (x.site.kind === 'CAMP' && (toll > 0 || x.killing > 0));
      const r = holding ? (x.held !== undefined ? siteRadius(x.held) : 4) : skull ? 9 : 5;
      const peakR = holding && x.peak !== undefined && x.held !== undefined && x.peak > x.held ? siteRadius(x.peak) : undefined;
      const moving = holding ? x.held !== undefined && x.peak !== undefined && x.held !== Math.round(x.held) : toll !== Math.round(toll) || x.received !== Math.round(x.received);
      const figure = holding
        ? x.dead !== undefined ? `${people(x.dead, x.dead !== Math.round(x.dead))} murdered` : x.held !== undefined ? (x.reckoned ? `${people(x.held, moving)} left*` : people(x.held, moving)) : ''
        : x.total !== undefined ? `${people(toll, moving)} murdered`
        : x.site.kind === 'SHOOTING_SITE' ? (toll > 0 ? `${people(toll, moving)} murdered` : '')
        : x.site.kind === 'KILLING_CENTRE' ? (toll > 0 ? `at least ${people(toll, moving)}` : '')
        : // A camp: the transports a telling counts are a floor, and a killing there is said as one.
          toll > 0 ? `${people(toll, moving)} murdered` : x.received > 0 ? `at least ${people(x.received, moving)}` : '';
      return { x, x0, y0, holding, skull, r, peakR, text: figure ? `${x.site.name}: ${figure}` : x.site.name };
    });
  const siteLabels: { key: string; x: number; y: number; text: string; dim: boolean }[] = [];
  for (const s of siteMarks) {
    const off = Math.max(s.r, 6) + 5;
    const wide = s.text.length * 6.3;
    const spot = [{ x: s.x0 + off, y: s.y0 + 4 }, { x: s.x0 - off - wide, y: s.y0 + 4 }, { x: s.x0 - wide / 2, y: s.y0 - off - 2 }, { x: s.x0 - wide / 2, y: s.y0 + off + 10 }].find((c) => free(textBox(c.x, c.y, s.text, 11.5), taken) && inside(textBox(c.x, c.y, s.text, 11.5), w, h));
    if (!spot) continue;
    taken.push(textBox(spot.x, spot.y, s.text, 11.5));
    siteLabels.push({ key: s.x.site.siteId, ...spot, text: s.text, dim: s.x.closed });
  }
  const sitePoint = new Map(moment.sites.map((x) => [x.site.siteId, x.site.position] as const));
  const transports = moment.active.flatMap((a) => {
    const e = a.event;
    if (e.kind !== 'DEPORT' || !e.site || !e.toSite) return [];
    const [from, to] = [sitePoint.get(e.site), sitePoint.get(e.toSite)];
    if (!from || !to) return [];
    const pts = [from, ...(e.via ?? []), to].map((p) => at(p));
    return [{ key: a.key, pts, p: a.p }];
  });
  // Every way people have been sent so far stays on the chart, faint: the lines add up to the net that was drawn over Europe.
  const ways = new Map<string, [number, number][]>();
  shots.slice(0, Math.max(0, shot)).forEach((fs) => {
    for (const e of fs.shot.events) {
      if (e.kind !== 'DEPORT' || !e.site || !e.toSite) continue;
      const [from, to] = [sitePoint.get(e.site), sitePoint.get(e.toSite)];
      if (from && to) ways.set(`${e.site}>${e.toSite}`, [from, ...(e.via ?? []), to].map((p) => at(p)));
    }
  });
  for (const n of moment.finds) {
    const [x, y] = at(n.at);
    const r = Math.max(7, n.radiusKm ? kmToPx(n.radiusKm) : 0);
    const spot = [{ x: x + r + 5, y: y + 4 }, { x: x + r + 5, y: y - 10 }, { x: x + r + 5, y: y + 18 }, { x: x - r - 5 - n.text.length * 6.4, y: y + 4 }].find((s) => free(textBox(s.x, s.y, n.text, 12), taken) && inside(textBox(s.x, s.y, n.text, 12), w, h));
    if (!spot) continue;
    taken.push(textBox(spot.x, spot.y, n.text, 12));
    written.push({ key: n.key, ...spot, text: n.text, color: FIND_COLOR });
  }
  // A death is marked where it happened; a man hurt, frostbitten, sick or snow-blind is not a mark on the ground.
  const falls = moment.falls.filter((f) => !AILMENTS.has(f.fate));
  // Several may have died in one place (a tent): each name takes a line of its own, one above the last.
  const placed: [number, number][] = [];
  for (const f of falls) {
    const [x, y] = at(f.at);
    const text = `${f.name}, ${FATE_WORD[f.fate]}`;
    const above = placed.filter(([px, py]) => Math.hypot(px - x, py - y) < 16).length;
    placed.push([x, y]);
    const lift = above * 14;
    const spot = above > 0 ? { x: x + 10, y: y - 8 - lift } : ([{ x: x + 10, y: y - 8 }, { x: x + 10, y: y + 16 }, { x: x + 10, y: y - 22 }, { x: x + 10, y: y + 30 }].find((s) => free(textBox(s.x, s.y, text, 11.5), taken)) ?? { x: x + 10, y: y - 8 });
    taken.push(textBox(spot.x, spot.y, text, 11.5));
    written.push({ key: f.key, ...spot, text, color: f.allegiance ? COLOR[f.allegiance] : 'var(--color-paper)' });
  }
  // ...but while it happens, a word by the party.
  for (const a of moment.active) {
    const e = a.event;
    if (e.kind !== 'FALL' || !e.fate || !AILMENTS.has(e.fate) || !e.force || !e.name) continue;
    const c = centres.get(e.force);
    if (!c) continue;
    const ext = extents.current.get(e.force);
    const text = `${e.name}: ${FATE_WORD[e.fate]}`;
    const r = Math.min(60, ext?.rx ?? 14);
    const spot = [{ x: c[0] + r + 8, y: c[1] - 10 }, { x: c[0] + r + 8, y: c[1] + 16 }, { x: c[0] - r - 8 - text.length * 6.4, y: c[1] - 10 }, { x: c[0] + r + 8, y: c[1] - 26 }].find((s) => free(textBox(s.x, s.y, text, 11.5), taken) && inside(textBox(s.x, s.y, text, 11.5), w, h));
    if (!spot) continue;
    taken.push(textBox(spot.x, spot.y, text, 11.5));
    written.push({ key: a.key, ...spot, text, color: 'var(--color-lamp)' });
  }
  const marks = replay.ground?.marks ?? [];
  const markLabels: { key: number; x: number; y: number; text: string }[] = [];
  // From far off the works are a speck: their names would only lie across the country round them.
  const all = marks.flatMap((m) => m.points.map(at));
  const spread = all.length ? Math.max(Math.max(...all.map((p) => p[0])) - Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[1])) - Math.min(...all.map((p) => p[1]))) : 0;
  marks.forEach((m, i) => {
    if (!m.label || spread < 70) return;
    const pts = m.points.map(at);
    const [x, y] = [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
    if (x < 0 || x > w || y < 0 || y > h) return;
    // A work is named only when the chart is close enough to see it.
    const reach = Math.max(...pts.map((p) => Math.hypot(p[0] - x, p[1] - y)));
    if (m.shape !== 'POINT' && reach < 9) return;
    const spot = [{ x, y: m.shape === 'AREA' ? y + 4 : y - 6 }, { x, y: y + 15 }, { x, y: y - 18 }].find((s) => free(textBox(s.x, s.y, m.label!, 10.5, 'middle'), taken));
    if (!spot) return;
    taken.push(textBox(spot.x, spot.y, m.label, 10.5, 'middle'));
    markLabels.push({ key: i, ...spot, text: m.label });
  });
  // The works: every one that is built, with a name where the chart is close enough to tell them apart.
  const works: { key: string; pts: XY[]; nets?: XY[][]; r: number; m: (typeof moment.works)[number]; spread?: { x: number; y: number; r: number } }[] = [];
  const workLabels: { key: string; x: number; y: number; text: string; color: string }[] = [];
  for (const m of moment.works) {
    if (!m.built) continue;
    const nets = m.work.paths?.map((line) => line.map(at) as XY[]);
    const pts: XY[] = m.work.path ? m.work.path.map(at) : m.work.position ? [at(m.work.position)] : (nets?.flat() ?? []);
    const r = m.work.radiusKm ? kmToPx(m.work.radiusKm) : 0;
    if (pts.length === 0) continue;
    // Off the chart altogether: by its box, since a long line may cross the chart with no point on it.
    const [bx0, bx1, by0, by1] = [Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1]))];
    if (bx1 < -r - 30 || bx0 > w + r + 30 || by1 < -r - 30 || by0 > h + r + 30) continue;
    // A net of hedges is drawn only where the chart is close enough to tell one field from the next.
    if (nets && kmToPx(0.1) < 7) continue;
    // Ground laid waste comes on outward from the nearest burst, as the ruin spread from it; with no burst it fades in.
    let spread: { x: number; y: number; r: number } | undefined;
    if (m.work.kind === 'DEVASTATION' && m.was === 'ABSENT' && m.change < 1 && moment.blasts.length > 0) {
      const mid: XY = [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
      const near = moment.blasts.map((b) => at(b.at)).sort((a, b) => Math.hypot(a[0] - mid[0], a[1] - mid[1]) - Math.hypot(b[0] - mid[0], b[1] - mid[1]))[0]!;
      const reach = Math.max(...pts.map((p) => Math.hypot(p[0] - near[0], p[1] - near[1]) + r)) + 2;
      spread = { x: near[0], y: near[1], r: reach * easeOut(m.change) };
    }
    works.push({ key: m.work.workId, pts, nets, r, m, spread });
    if (!m.work.label) continue;
    const area = m.work.kind === 'INUNDATION' || m.work.kind === 'DEVASTATION';
    const line = pts.length > 1 && !nets && !area;
    if (line ? lineLength(pts) < 70 : kmToPx(1) < 22) continue;
    // Laid waste: its name stands inside it, once enough of it has come on to be read.
    if (m.work.kind === 'DEVASTATION' && m.change < 0.6) continue;
    const mid: XY = area && pts.length > 2 ? [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length] : pts[Math.floor(pts.length / 2)]!;
    const off = line ? 0 : Math.max(11, r);
    const spot = [{ x: mid[0], y: mid[1] - off - 6 }, { x: mid[0], y: mid[1] + off + 14 }, { x: mid[0], y: mid[1] - off - 18 }, { x: mid[0], y: mid[1] + off + 26 }].find((sp) => free(textBox(sp.x, sp.y, m.work.label!, 10.5, 'middle'), taken) && inside(textBox(sp.x, sp.y, m.work.label!, 10.5, 'middle'), w, h));
    if (!spot) continue;
    taken.push(textBox(spot.x, spot.y, m.work.label, 10.5, 'middle'));
    workLabels.push({ key: m.work.workId, ...spot, text: m.work.label, color: COLOR[m.work.allegiance] });
  }
  const workKinds = workKeys(works.map((x) => ({ kind: x.m.work.kind, state: x.m.state })));
  const wasted = works.filter((x) => x.m.work.kind === 'DEVASTATION');

  const printable = useMemo(() => [...[...base.places].sort((a, b) => a.minZoom - b.minZoom), ...(morePlaces?.places ?? [])], [base, morePlaces]);
  const towns: { id: string; name: string; x: number; y: number; sea: boolean; kind: Parameters<typeof PlaceMark>[0]['kind'] }[] = [];
  for (const p of printable) {
    if (towns.length >= (simplified ? (w < 550 ? 2 : 6) : 60)) break;
    if (camera.zoom < p.minZoom) continue;
    const site = art?.sites[p.name];
    const [x, sy] = at(site ?? p);
    const y = sy - (site ? Math.min(60, 6 + kmToPx(site.kind==='village' ? .12 : .05)) : 0);
    if (x < -40 || x > w + 40 || y < -10 || y > h + 10) continue;
    const sea = 'sea' in p && !!p.sea;
    if (!sea) {
      const box = textBox(x + 5, y - 4, p.name, 11);
      if (!inside(box, w, h) || !free(box, taken)) continue;
      taken.push(box);
    }
    towns.push({ id: `${p.name}|${p.lat},${p.lon}`, name: p.name, x, y, sea, kind: 'kind' in p ? p.kind : undefined });
  }

  // The lamp is turned on what the shot is about: its pool of light follows those forces, most of the way, and never jumps.
  const lit = [...told].map((id) => centres.get(id)).filter((c): c is [number, number] => !!c && c[0] > 0 && c[0] < w && c[1] > 0 && c[1] < h);
  const aim: [number, number] = lit.length > 0 ? [50 + ((lit.reduce((a, c) => a + c[0], 0) / lit.length / w) * 100 - 50) * 0.7, 46 + ((lit.reduce((a, c) => a + c[1], 0) / lit.length / h) * 100 - 46) * 0.7] : [50, 46];
  const lamp = useRef<{ at: [number, number]; jump: number }>({ at: aim, jump });
  const follow = playing && lamp.current.jump === jump ? 0.045 : 1;
  lamp.current = { at: [lamp.current.at[0] + (aim[0] - lamp.current.at[0]) * follow, lamp.current.at[1] + (aim[1] - lamp.current.at[1]) * follow], jump };
  const kinds = (Object.keys(KIND_WORD) as ForceKind[]).filter((k) => replay.forces.some((f) => f.kind === k));

  const path = (points: [number, number][]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  const night = moment.light === 'NIGHT';
  /** An expedition: parties, ponies, dogs or motors leave their tracks on the snow. */
  const travelling = useMemo(() => replay.forces.some((f) => EXPEDITION.has(f.kind)), [replay]);
  /** Whether anything in this replay is fired with powder: a night before gunpowder is lit by fire alone. */
  const guns = useMemo(() => replay.scenes.some((sc) => sc.shots.some((sh) => sh.events.some((e) => (e.kind === 'FIRE' || e.kind === 'BOMBARD') && e.weapon !== 'ARROWS' && e.weapon !== 'SPEARS'))), [replay]);

  return (
    <div ref={wrap} className="relative h-full w-full min-w-0 overflow-hidden select-none"
      style={{cursor:onPick?'crosshair':undefined,...(art?{'--color-friendly':primaryFriendly?'#184795':'#b4261d','--color-enemy':primaryFriendly?'#b4261d':'#184795'}:{})}}
      onClick={onPick && ((event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        onPick(proj.unproject(event.clientX - rect.left, event.clientY - rect.top, view), Math.min(w,h) * 0.94 / kmToPx(1));
      })}>
      {guide.length > 0 && <svg width={w} height={h} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
        <polyline points={guide.join(' ')} stroke="var(--color-lamp)" strokeWidth="2" strokeDasharray="5 4" fill="none"/>
        {guide.map(([x,y],i) => <g key={i} transform={`translate(${x},${y})`}>
          <circle r="10" fill="var(--color-ink)" stroke="var(--color-lamp)"/>
          <text textAnchor="middle" y="4" fill="var(--color-lamp)" fontSize="11">{i===0 ? 'A' : i===guide.length-1 ? 'B' : i}</text>
        </g>)}
      </svg>}
      <div ref={shaker} className={`absolute inset-0 will-change-transform ${art?'atlas-day':''}`}>
        <div className="absolute inset-0" style={art?{filter:'grayscale(.95) brightness(3.6) contrast(.63) brightness(1.19)'}:undefined}>
        <Ground base={base} proj={proj} view={view} w={w} h={h} zoom={camera.zoom} terrain={terrain} backdrop={backdrop} coverage={coverage} graticule={graticule} looking={looking} linesAlpha={art ? .55 : 1} />
        </div>
        {art && <LandscapeLayer art={art} at={at} km={kmToPx(1)} w={w} h={h} marks={marks}/>}
        {art && <div className="pointer-events-none absolute inset-0" style={{background:`linear-gradient(115deg, #ffe8ae22, transparent 55%, #2a211638),rgba(81,38,17,${Math.max(0,shot+u-20)*.029})`}}/>}

        {/* Tint only the ground, using the recorded conditions. Keep type and marks clear. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-safe:transition-colors motion-safe:duration-1000"
          style={{ backgroundColor: moment.conditions.some(c => ['SNOW_LYING', 'SNOWFALL', 'BLIZZARD', 'DRIFT'].includes(c)) ? '#d3ecff24'
            : moment.conditions.includes('FOG') ? '#b2c2c938'
            : moment.conditions.includes('RAIN') ? '#07203936'
            : moment.conditions.includes('MUD') ? '#78533529'
            : moment.conditions.includes('OVERCAST') ? '#8495a018' : 'transparent' }} />
        {/* Under the fighting: printed places, the works, and the tracks travelled */}
        <svg width={w} height={h} className="absolute inset-0 block font-type" aria-hidden="true">
          {routes.map(({id,drawn,width,alpha,b,angle}) => (
            <g key={id} opacity={alpha} fill="#ffe7a1">
              <path d={path(drawn)} stroke="#ffe7a1" strokeWidth={width} fill="none" strokeLinejoin="round"/>
              <path d="M1.2 0L-.4 -1.04V1.04Z" transform={`translate(${b.join(' ')}) rotate(${angle}) scale(${width})`}/>
            </g>
          ))}
          <g fontSize="11">
            {towns.map((p) =>
              p.sea ? (
                <text key={p.id} x={p.x} y={p.y} textAnchor="middle" fill="var(--color-neutral)" fillOpacity="0.85" style={HALO} fontStyle="italic" fontSize="13" letterSpacing="3">
                  {p.name}
                </text>
              ) : (
                <g key={p.id} color="var(--color-paper)" fill="var(--color-paper)" opacity={art ? .94 : .5}>
                  <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
                    {!art?.sites[p.name] && <PlaceMark kind={p.kind} />}
                  </g>
                  <text x={p.x + 5} y={p.y - 4} style={HALO} data-ink="town">
                    {p.name}
                  </text>
                </g>
              ),
            )}
          </g>
          {/* The tidal flat of each shore, bare from the high-water line down to the low: the water is laid over it with the fighting */}
          <g>
            {(replay.shores ?? []).map((sh) => (
              <ShoreMark key={sh.shoreId} low={sh.lowWater.map(at)} high={sh.highWater.map(at)} />
            ))}
          </g>
          <g>
            {marks.map((m, i) => m.label && (art?.roads.includes(m.label) || art?.gardens.includes(m.label) || art?.trees[m.label]) ? null : (
              <GroundMark key={i} mark={m} points={m.points.map(at)} />
            ))}
            {markLabels.map((l) => (
              <text key={l.key} x={l.x} y={l.y} textAnchor="middle" fontSize="10.5" fill="var(--color-khaki)" fillOpacity="0.85" style={HALO} data-ink="pencil">
                {l.text}
              </text>
            ))}
          </g>
          <g>
            {/* Flooded ground lies under everything built on or beside it */}
            {[...works].sort((a, b) => Number(b.m.work.kind === 'INUNDATION' || b.m.work.kind === 'DEVASTATION') - Number(a.m.work.kind === 'INUNDATION' || a.m.work.kind === 'DEVASTATION')).map(({ key, pts, nets, r, m, spread }) => (
              <g key={key} data-work={key}>
                {m.change < 1 && m.was !== 'ABSENT' && <WorkMark work={{ ...m.work, state: m.was }} points={pts} nets={nets} radiusPx={r} rangePx={m.work.rangeKm ? kmToPx(m.work.rangeKm) : 0} color={COLOR[m.work.allegiance]} seed={key} opacity={1 - m.change} scale={kmToPx(0.01) / 3.2} north={m.work.position ? proj.northAt(m.work.position) : 0} />}
                <WorkMark work={{ ...m.work, state: m.state }} points={pts} nets={nets} radiusPx={r} rangePx={m.work.rangeKm ? kmToPx(m.work.rangeKm) : 0} color={COLOR[m.work.allegiance]} seed={key} opacity={spread ? 1 : m.change} spread={spread} scale={kmToPx(0.01) / 3.2} north={m.work.position ? proj.northAt(m.work.position) : 0} />
              </g>
            ))}
            {workLabels.map((l) => (
              <text key={l.key} x={l.x} y={l.y} textAnchor="middle" fontSize="10.5" fill={l.color} fillOpacity="0.9" style={HALO} data-ink="pencil">
                {l.text}
              </text>
            ))}
          </g>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {moment.trails.map((tr, i) => {
              // A party, a pony string, a dog team or a motor leaves its own track on the snow (drawn with the field) in place of this.
              if (EXPEDITION.has(moment.byId.get(tr.forceId)?.force.kind ?? 'INFANTRY')) return null;
              const pts = travelled(tr.points.map(at), tr.p);
              if (pts.length < 2) return null;
              // Only the part travelled is drawn, and dotted: the track between sourced places is not itself sourced.
              return <path key={i} d={path(pts)} stroke={COLOR[tr.allegiance]} strokeOpacity={tr.pace === 'ROUT' ? 0.3 : 0.55} strokeWidth={tr.pace === 'CHARGE' ? 2.4 : 1.8} strokeDasharray="1 5" />;
            })}
            {/* Where a force on the move is making for: the rest of its track, lightly, with a head where it will stand. A rout has no such aim. */}
            {moment.trails.map((tr, i) => {
              if (routes.some(r=>r.id===tr.forceId) || tr.p >= 1 || tr.pace === 'ROUT' || EXPEDITION.has(moment.byId.get(tr.forceId)?.force.kind ?? 'INFANTRY')) return null;
              const pts = ahead(tr.points.map(at), tr.p);
              const [a, b] = [pts.at(-2), pts.at(-1)];
              if (!a || !b || lineLength(pts as XY[]) < 26) return null;
              const deg = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
              // It fades as the force closes on the place, so the head never sits on the men.
              const fade = Math.min(1, (1 - tr.p) * 3.5);
              return (
                <g key={`a${i}`} opacity={(0.62 * fade).toFixed(3)} stroke={COLOR[tr.allegiance]} data-ahead={tr.forceId}>
                  <path d={path(pts)} strokeWidth="1.3" strokeDasharray="6 5" />
                  <path d="M-9 -4.5L0 0L-9 4.5" strokeWidth="1.8" transform={`translate(${b[0].toFixed(1)} ${b[1].toFixed(1)}) rotate(${deg.toFixed(1)})`} />
                </g>
              );
            })}
          </g>
        </svg>

        <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 block" style={{ width: w, height: h }} />

        {/* Over the fighting: who is who, and what the story writes on the chart */}
        <svg width={w} height={h} role="img" aria-label={shot < 0 ? 'The field before the action.' : `The field: ${shots[shot]?.scene.title ?? ''}.`} className="absolute inset-0 block font-type">
          {/* A burst: the cloud over the city in plan, the rings of the distances the sources give, the point under it */}
          {blasts.map(({ b, x, y, cloud, grow, rings, wide }) => {
            const cloudR = Math.max(8, kmToPx(CLOUD_KM)) * (0.35 + 0.65 * cloud);
            const lobes = Array.from({ length: 7 }, (_, i) => {
              const a = i * 0.9 + (b.key.length % 5) * 0.37;
              const d = i === 0 ? 0 : cloudR * (0.42 + ((i * 37) % 11) / 40);
              return { cx: x + Math.cos(a) * d, cy: y + Math.sin(a) * d * 0.85, r: cloudR * (i === 0 ? 0.9 : 0.55 + ((i * 53) % 7) / 25) };
            });
            return (
              <g key={b.key} pointerEvents="none">
                {cloud > 0 && wide >= 30 && (
                  <g opacity={(0.9 * Math.min(1, cloud * 1.6)).toFixed(3)}>
                    {lobes.map((l, i) => (
                      <circle key={i} cx={l.cx.toFixed(1)} cy={l.cy.toFixed(1)} r={l.r.toFixed(1)} fill="url(#blast-cloud)" />
                    ))}
                  </g>
                )}
                {grow > 0 &&
                  rings.map((r, i) =>
                    r.px * grow < 1.5 ? null : <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={(r.px * grow).toFixed(1)} fill="none" stroke="var(--color-paper)" strokeOpacity={(0.85 - i * 0.12).toFixed(2)} strokeWidth={i === 0 ? 1.4 : 1.1} />,
                  )}
                <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} stroke="var(--color-paper)" strokeWidth="1.2" fill="none">
                  <path d="M-6 0H-2.5M2.5 0H6M0 -6V-2.5M0 2.5V6" stroke="var(--color-sea)" strokeWidth="3.4" />
                  <path d="M-6 0H-2.5M2.5 0H6M0 -6V-2.5M0 2.5V6" />
                  <circle r="1.3" fill="var(--color-paper)" stroke="none" />
                </g>
              </g>
            );
          })}
          {ringLabels.map((l) => (
            <text key={l.key} x={l.x} y={l.y} textAnchor={l.anchor} fontSize="11" fill="var(--color-paper)" fillOpacity="0.92" style={HALO} data-ink="plot">
              {l.text}
            </text>
          ))}
          {sparks.map((sp) => (
            <g key={sp.key} pointerEvents="none" opacity={sp.k.toFixed(3)}>
              <circle cx={sp.x.toFixed(1)} cy={sp.y.toFixed(1)} r={(10 + 30 * sp.k).toFixed(1)} fill="url(#blast-spark)" />
              <circle cx={sp.x.toFixed(1)} cy={sp.y.toFixed(1)} r="2.4" fill="#fff" />
            </g>
          ))}
          {moment.active.map((a) => {
            const e = a.event;
            if (!script?.ranks && e.kind === 'HOLD' && e.force) {
              const c = centres.get(e.force);
              const d = extents.current.get(e.force);
              if (!c) return null;
              return <ellipse key={a.key} cx={c[0]} cy={c[1]} rx={(d?.rx ?? 16) + 6} ry={(d?.ry ?? 16) + 6} fill="none" stroke="var(--color-lamp)" strokeWidth="1.4" strokeOpacity="0.7" className="focus-pulse" />;
            }
            if (e.kind === 'CLASH' && e.forces) {
              const pts = e.forces.map((id) => centres.get(id)).filter((p): p is [number, number] => !!p);
              if (pts.length < 2) return null;
              const [x, y] = [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
              return (
                <g key={a.key} transform={`translate(${x.toFixed(1)} ${(y - 26).toFixed(1)})`} className="focus-pulse" stroke="var(--color-lamp)" strokeWidth="2" strokeLinecap="round" style={HALO}>
                  <path d="M-7 -7L7 7M7 -7L-7 7" stroke="var(--color-sea)" strokeWidth="5" />
                  <path d="M-7 -7L7 7M7 -7L-7 7M-8 -3L-3 -8M8 -3L3 -8" />
                </g>
              );
            }
            return null;
          })}
          {[...ways].map(([key, pts]) => (
            <polyline key={key} points={pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} fill="none" stroke="var(--color-paper-dim)" strokeOpacity="0.55" strokeWidth="0.9" strokeDasharray="1 5" strokeLinecap="round" />
          ))}
          {transports.map((t) => (
            <g key={t.key} fill="none" strokeLinecap="round">
              <polyline points={t.pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} stroke="var(--color-paper-dim)" strokeWidth="1" strokeDasharray="1 4" />
              {[0, 0.14, 0.28].map((lag) => {
                const u = t.p * 1.28 - lag;
                if (u <= 0 || u >= 1) return null;
                const [x, y] = alongPx(t.pts, u);
                return <rect key={lag} x={(x - 2.5).toFixed(1)} y={(y - 1.5).toFixed(1)} width="5" height="3" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="0.6" />;
              })}
            </g>
          ))}
          {siteMarks.map((s) => (
            <g key={s.x.site.siteId} transform={`translate(${s.x0.toFixed(1)} ${s.y0.toFixed(1)})`} opacity={s.x.change < 1 && !s.x.closed ? Math.max(0.15, s.x.change) : 1}>
              {s.holding ? (
                <>
                  {s.peakR !== undefined && <circle r={s.peakR.toFixed(1)} fill="none" stroke="var(--color-paper-dim)" strokeWidth="0.9" strokeDasharray="2 3" />}
                  {s.x.killing > 0 && s.x.killing < 1 && <circle r={(8 + 30 * s.x.killing).toFixed(1)} fill={ASH} fillOpacity={(0.34 * (1 - s.x.killing)).toFixed(3)} stroke="none" style={{ filter: 'blur(3px)' }} />}
                  {s.x.site.kind === 'POPULATION' && s.x.held !== undefined ? (
                    <circle r={s.r.toFixed(1)} fill="var(--color-paper)" fillOpacity="0.07" stroke="var(--color-paper)" strokeOpacity="0.75" strokeWidth="1.1" />
                  ) : s.x.held === undefined ? (
                    <circle r="4" fill="none" stroke="var(--color-paper)" strokeWidth="1.4" strokeDasharray="1.5 2" />
                  ) : s.x.held > 0 ? (
                    <circle r={s.r.toFixed(1)} fill="var(--color-paper)" fillOpacity="0.16" stroke="var(--color-paper)" strokeWidth="1.4" />
                  ) : (
                    <path d="M-3 -3L3 3M3 -3L-3 3" stroke="var(--color-paper-dim)" strokeWidth="1.2" />
                  )}
                </>
              ) : (
                <>
                  {s.x.arriving > 0 && s.x.arriving < 1 && (
                    <circle r={(8 + 34 * s.x.arriving).toFixed(1)} fill={ASH} fillOpacity={(0.34 * (1 - s.x.arriving)).toFixed(3)} stroke="none" style={{ filter: 'blur(3px)' }} />
                  )}
                  {s.x.killing > 0 && s.x.killing < 1 && (
                    <circle r={(8 + 34 * s.x.killing).toFixed(1)} fill={ASH} fillOpacity={(0.34 * (1 - s.x.killing)).toFixed(3)} stroke="none" style={{ filter: 'blur(3px)' }} />
                  )}
                  {s.skull ? (
                    <SkullMark round={s.x.site.kind === 'SHOOTING_SITE'} dim={s.x.closed} />
                  ) : (
                    <rect x="-5" y="-5" width="10" height="10" fill="none" stroke={s.x.closed ? 'var(--color-paper-dim)' : 'var(--color-paper)'} strokeWidth="1.5" />
                  )}
                </>
              )}
            </g>
          ))}
          {siteLabels.map((l) => (
            <text key={l.key} x={l.x} y={l.y} fontSize="11.5" fill="var(--color-paper)" fillOpacity={l.dim ? 0.6 : 0.95} style={HALO} data-ink="plot">
              {l.text}
            </text>
          ))}
          {moment.finds.map((n) => {
            const [x, y] = at(n.at);
            const r = n.radiusKm ? kmToPx(n.radiusKm) : 0;
            return (
              <g key={n.key} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} className={n.p < 1 ? 'replay-pop' : undefined} stroke={FIND_COLOR} fill="none">
                {r > 7 && <circle r={r.toFixed(1)} strokeWidth="1.2" strokeDasharray="2 3" fill={FIND_COLOR} fillOpacity="0.1" />}
                <path d="M0 -6L6 0L0 6L-6 0Z" stroke="var(--color-sea)" strokeWidth="4.5" />
                <path d="M0 -6L6 0L0 6L-6 0Z" strokeWidth="1.8" fill="var(--color-ink)" />
              </g>
            );
          })}
          {falls.map((f) => {
            const [x, y] = at(f.at);
            return (
              <g key={f.key} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} className="replay-pop" stroke={f.allegiance ? COLOR[f.allegiance] : 'var(--color-paper)'} strokeWidth="2">
                <path d="M0 -8V7M-5 -3H5" stroke="var(--color-sea)" strokeWidth="5" />
                <path d="M0 -8V7M-5 -3H5" />
              </g>
            );
          })}
          {ringsHere.map((x) => {
            const [cx, cy] = at(x.at);
            const turn = Math.min(1, x.p * 2.5);
            const right = cx < w * 0.55;
            return (
              <g key={x.key} fill="none" stroke="var(--color-lamp)" strokeLinecap="round">
                {/* A pencil's ring: drawn round once, not quite closed, with a second lighter pass. */}
                <ellipse cx={cx} cy={cy} rx="19" ry="16" strokeWidth="2.2" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - turn} transform={`rotate(-12 ${cx.toFixed(1)} ${cy.toFixed(1)})`} />
                <ellipse cx={cx + 1} cy={cy - 1} rx="21" ry="17.5" strokeWidth="1" opacity="0.6" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.max(0, turn * 1.4 - 0.4)} transform={`rotate(9 ${cx.toFixed(1)} ${cy.toFixed(1)})`} />
                {turn > 0.5 && (
                  <text x={cx + (right ? 26 : -26)} y={cy + 4.5} textAnchor={right ? 'start' : 'end'} fontSize="13" fill="var(--color-lamp)" stroke="none" style={HALO} data-ink="pencil">
                    {x.text}
                  </text>
                )}
              </g>
            );
          })}
          {written.map((n) => (
            <text key={n.key} x={n.x} y={n.y} fontSize="12" fontStyle="italic" fill={n.color} style={HALO} className="replay-pop" data-ink="pencil">
              {n.text}
            </text>
          ))}
          {labels.map(({ f, x, y, anchor, name, sub, alpha }) => (
            <g key={f.force.forceId} style={{ opacity: alpha, transition: playing ? 'opacity 0.5s' : undefined }} data-feature={f.force.forceId}>
              <text x={x} y={y} textAnchor={anchor} fontSize="12" fontWeight={told.has(f.force.forceId) ? 600 : undefined} fill={art ? '#fff9df' : COLOR[f.force.allegiance]} style={HALO} data-ink="plot">
                {name}
              </text>
              {sub && (
                <text x={x} y={y + 12} textAnchor={anchor} fontSize="10.5" fill={STATUS_WORD[f.status] ? 'var(--color-lamp)' : 'var(--color-paper)'} fillOpacity={STATUS_WORD[f.status] ? 1 : 0.75} style={HALO} className="tabular-nums" letterSpacing={STATUS_WORD[f.status] ? 1.2 : 0} data-ink="plot">
                  {STATUS_WORD[f.status] ? sub.toUpperCase() : sub}
                </text>
              )}
            </g>
          ))}
          <rect width={w} height={h} fill="url(#replay-lamp)" pointerEvents="none" />
          <defs>
            <radialGradient id="blast-cloud">
              <stop offset="0%" stopColor="#dcd7cc" stopOpacity="0.15" />
              <stop offset="60%" stopColor="#d4cec2" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#d4cec2" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="blast-spark">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="35%" stopColor="#fff8e6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#fff8e6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="replay-lamp" cx={`${lamp.current.at[0].toFixed(1)}%`} cy={`${lamp.current.at[1].toFixed(1)}%`} r="75%">
              <stop offset="55%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity="0.5" />
            </radialGradient>
          </defs>
        </svg>
        {/* The flash: the whole chart goes to white and comes back. Nothing more. */}
        {flash > 0.002 && <div className="pointer-events-none absolute inset-0 bg-white" style={{ opacity: flash }} />}
      </div>

      {!ghost && <ChartFurniture base={base} proj={proj} view={view} clearW={w - reserved} clearLeft={reserved} terrain={terrain} locator={locator} className="absolute bottom-3" style={{ left: 12 + reserved }} />}

      {!ghost && <PeopleStrip people={persons} />}
      {!ghost && <AbroadSheet places={ringsAbroad} home={base.bounds} left={reserved + FURNITURE.inset + FURNITURE.w + 24} />}

      {!ghost && <ReckoningPanel reckoning={moment.reckoning} sites={moment.sites} against={replay.reckoning} />}

      {!ghost && <Instruments elements={moment.elements} gauges={moment.gauges} roster={onField} forces={parties} north={proj.northAt(camera)} />}

      {!ghost && (
      <div className="absolute bottom-3 z-10 flex max-h-[88%] flex-col items-end gap-1.5" style={{ right: reckoningH > 0 && w > 540 ? RECKONING_W + 24 : 12 }}>
      {keyOpen && (
      <ul id="replay-key" className="hud-panel max-w-[15.5rem] overflow-y-auto space-y-0.5 px-2.5! py-2! font-type text-xs text-paper-dim">
        {replay.forces.length > 0 && (
          <li className="flex items-center gap-2">
            <Dots color="var(--color-friendly)" />
            {briefing.factionName}
          </li>
        )}
        {replay.forces.some((f) => f.allegiance === 'ENEMY') && (
          <li className="flex items-center gap-2">
            <Dots color="var(--color-enemy)" />
            {briefing.otherSide ?? 'The enemy'}
          </li>
        )}
        {kinds.length > 1 && (
          <li className="grid grid-cols-2 gap-x-2 gap-y-0.5 py-0.5">
            {kinds.map((k) => (
              <span key={k} className="flex items-center gap-1.5 whitespace-nowrap">
                <KindGlyph kind={k} />
                {KIND_WORD[k]}
              </span>
            ))}
          </li>
        )}
        {moment.forces.some((f) => f.squares) && (
          <li className="flex items-center gap-2">
            <svg width="22" height="10" aria-hidden="true" fill="none" stroke="var(--color-paper-dim)" strokeWidth="1.3" strokeDasharray="1.4 1.2">
              <rect x="1.5" y="1.5" width="8" height="5" />
              <rect x="12.5" y="3.5" width="8" height="5" />
            </svg>
            Foot in square (where each stands is a reconstruction)
          </li>
        )}
        {replay.forces.length > 0 && (casualties || !bombed) && (
          <li className="flex items-center gap-2">
            <svg width="22" height="10" aria-hidden="true">
              <path d="M3 2l5 5M8 2l-5 5M13 2l5 5M18 2l-5 5" stroke="var(--color-paper-dim)" strokeWidth="1" />
            </svg>
            {replay.forces.every((f) => PEACEFUL.has(f.kind)) ? 'Died' : 'Fallen, lost or sunk'}
          </li>
        )}
        {workKinds.length > 0 && (
          <li className="grid grid-cols-2 gap-x-2 gap-y-0.5 py-0.5">
            {workKinds.map(({ key, kind, state, word }) => (
              <span key={key} className={`flex items-center gap-1.5 whitespace-nowrap ${word.length > 12 ? 'col-span-2' : ''}`}>
                <WorkGlyph kind={kind} state={state} color="var(--color-paper-dim)" />
                {word}
              </span>
            ))}
          </li>
        )}
        {wasted.length > 0 && (
          <li className="text-[0.68rem] leading-tight">
            {wasted.some((x) => x.m.work.basis === 'SURVEYED') && wasted.some((x) => x.m.work.basis !== 'SURVEYED') ? 'Laid waste: outline firm where a survey drew it, dashed where it is reconstructed.' : wasted.some((x) => x.m.work.basis === 'SURVEYED') ? 'Laid waste: outlines as a survey drew them.' : 'Laid waste: outlines reconstructed from the sources (dashed).'}
          </li>
        )}
        {moment.blasts.length > 0 && (
          <>
            <li className="flex items-center gap-2">
              <svg className="shrink-0" width="26" height="14" aria-hidden="true" fill="none" stroke="var(--color-paper)" strokeOpacity="0.8" strokeWidth="1">
                <circle cx="13" cy="7" r="6" />
                <circle cx="13" cy="7" r="3" />
                <circle cx="13" cy="7" r="0.9" fill="var(--color-paper)" />
              </svg>
              Distances from the point under the burst, as the sources give them
            </li>
            {blasts.some((x) => x.cloud > 0) && (
              <li className="flex items-center gap-2">
                <svg className="shrink-0" width="26" height="14" aria-hidden="true">
                  <ellipse cx="13" cy="7" rx="11" ry="6" fill="#d9d4ca" fillOpacity="0.35" />
                </svg>
                The cloud, in plan: a reconstruction
              </li>
            )}
          </>
        )}
        {moment.sites.some((x) => x.open) && (
          <>
            <li className="flex items-center gap-2">
              <svg className="shrink-0" width="26" height="14" aria-hidden="true" fill="none" stroke="var(--color-paper)" strokeWidth="1.3">
                <circle cx="13" cy="7" r="6" strokeDasharray="2 3" stroke="var(--color-paper-dim)" />
                <circle cx="13" cy="7" r="3" fill="var(--color-paper)" fillOpacity="0.16" />
              </svg>
              People held (area = a sourced count; dashed = before, or no count)
            </li>
            <li className="flex items-center gap-2">
              <svg className="shrink-0" width="26" height="20" viewBox="-13 -10 26 20" aria-hidden="true">
                <SkullMark />
              </svg>
              Killing centre: people deported there to be murdered. Open square: a camp
            </li>
            {moment.sites.some((x) => x.open && x.site.kind === 'SHOOTING_SITE') && (
              <li className="flex items-center gap-2">
                <svg className="shrink-0" width="26" height="20" viewBox="-13 -10 26 20" aria-hidden="true">
                  <SkullMark round />
                </svg>
                A place of massacre: people were shot or killed there
              </li>
            )}
            {moment.sites.some((x) => x.open && x.site.kind === 'POPULATION') && (
              <li className="flex items-center gap-2">
                <svg className="shrink-0" width="26" height="14" aria-hidden="true">
                  <circle cx="13" cy="7" r="6" fill="var(--color-paper)" fillOpacity="0.07" stroke="var(--color-paper)" strokeOpacity="0.75" strokeWidth="1.1" />
                </svg>
                The Jews of a country, as a source counts them. * left: this project&rsquo;s subtraction
              </li>
            )}
            <li className="flex items-center gap-2">
              <svg className="shrink-0" width="26" height="10" aria-hidden="true">
                <path d="M1 5H25" stroke="var(--color-paper-dim)" strokeDasharray="1 4" strokeLinecap="round" />
                <rect x="10" y="3.5" width="5" height="3" fill="var(--color-paper)" />
              </svg>
              Transports (a symbol, not a count of trains)
            </li>
            <li className="flex items-center gap-2">
              <svg className="shrink-0" width="26" height="12" aria-hidden="true">
                <circle cx="13" cy="6" r="6" fill={ASH} fillOpacity="0.4" />
              </svg>
              Arrival at a killing centre, or a shooting: the people were murdered. Nobody is drawn
            </li>
          </>
        )}
        {moment.finds.length > 0 && (
          <li className="flex items-center gap-2">
            <svg width="26" height="12" aria-hidden="true" fill="none" stroke={FIND_COLOR} strokeWidth="1.6">
              <path d="M13 1L18 6L13 11L8 6Z" />
            </svg>
            A find, where it was excavated
          </li>
        )}
        {moment.scars.length > 0 && (
          <li className="flex items-center gap-2">
            <svg width="26" height="10" aria-hidden="true" fill="#0d0f0c" stroke="var(--color-paper-dim)" strokeWidth="0.5">
              {[4, 10, 15, 21].map((x, i) => (
                <ellipse key={x} cx={x} cy={i % 2 ? 3.5 : 6.5} rx="2.1" ry="1.7" />
              ))}
            </svg>
            Ground torn by shellfire
          </li>
        )}
        {moment.gas.some((g) => !g.smoke) && (
          <li className="flex items-center gap-2">
            <svg width="26" height="10" aria-hidden="true">
              <ellipse cx="13" cy="5" rx="11" ry="4" fill="#b9c35a" fillOpacity="0.5" />
            </svg>
            Gas
          </li>
        )}
        {moment.gas.some((g) => g.smoke) && (
          <li className="flex items-center gap-2">
            <svg width="26" height="10" aria-hidden="true">
              <ellipse cx="13" cy="5" rx="11" ry="4" fill="#d6d6ce" fillOpacity="0.5" />
            </svg>
            Smoke
          </li>
        )}
        {moment.tide !== undefined && replay.shores && (
          <li className="flex items-center gap-2">
            <svg width="26" height="10" aria-hidden="true">
              <rect width="26" height="10" fill="#57533c" />
              <rect width="26" height={Math.round(moment.tide * 10)} fill="var(--color-sea)" />
              <path d={`M0 ${Math.round(moment.tide * 10)}H26`} stroke="#dcecf2" strokeWidth="1" />
            </svg>
            Tide: {moment.tide < 0.08 ? 'low water' : moment.tide > 0.92 ? 'high water' : `${Math.round(moment.tide * 10) * 10}% up the beach`}
          </li>
        )}
        {travelling && (
          <li className="flex items-center gap-2">
            <svg width="26" height="10" aria-hidden="true" stroke="#dee8f0" strokeOpacity="0.6" fill="#dee8f0" fillOpacity="0.6">
              <path d="M1 3.2H25M1 6.8H25" strokeWidth="0.7" />
              {[4, 9, 14, 19, 24].map((x, i) => (
                <ellipse key={x} cx={x} cy={i % 2 ? 4.3 : 5.7} rx="0.9" ry="0.6" stroke="none" />
              ))}
            </svg>
            Track on the snow
          </li>
        )}
        {moment.camps.some((c) => c.struck) && (
          <li className="flex items-center gap-2">
            <svg width="26" height="10" aria-hidden="true">
              <ellipse cx="13" cy="6" rx="8" ry="3.5" fill="#dee8f0" fillOpacity="0.15" />
              <path d="M11 8.4Q13.5 1.5 16 8.4Z" fill="#e9eef1" stroke="#0b0e12" strokeWidth="0.6" />
            </svg>
            Camp, struck
          </li>
        )}
        {moment.conditions.length > 0 && <li>{moment.conditions.map((c) => CONDITION_WORD[c]).join(', ')}{(moment.conditions.includes('BLIZZARD') || moment.conditions.includes('DRIFT')) && moment.elements?.wind?.fromDeg === undefined ? ' (where the wind came from is not recorded)' : ''}.</li>}
        {night && <li>{guns ? 'Night: lit by fire and gun flashes.' : 'Night: lit by fire.'}</li>}
        <li className="pt-1 text-[0.62rem] leading-tight opacity-80">
          {bombed ? (
            <>
              Nobody is drawn. The rings are distances given by the sources named in References. The flash, the cloud, the spread of the devastation between survey lines{replay.forces.some((f) => f.kind === 'AIRCRAFT') ? ' and the tracks of aircraft between sourced places' : ''} are a reconstruction.
            </>
          ) : replay.forces.length === 0 && replay.sites ? (
            <>Places are where the sources put them, and every number is a source&rsquo;s. The rings, the marks on the lines and the halo are symbols, and the line between two places is not a surveyed route.</>
          ) : travelling ? (
            <>Parties stand at the camps and places the sources name. The track between them, the figures, the look of the snow, the drift and the blizzard are a reconstruction; temperature, wind, surface, distances and stores are as recorded.</>
          ) : (
            <>
              Forces stand at the places the sources name. Tracks, formations and the look of the fighting are a reconstruction{replay.works ? ', as is where each shell fell' : ''}
              {replay.shores ? ', and the tide is drawn between the low-water and high-water lines by the heights the sources give' : ''}.
            </>
          )}
          {(replay.ground || replay.works) && ' The references say what the works are drawn from.'}
        </li>
      </ul>
      )}
      {/* The chart is meant to read without its key: it is there for whoever asks, with what is reconstruction said in it. */}
      <button type="button" onClick={() => setKeyOpen((v) => !v)} aria-expanded={keyOpen} aria-controls="replay-key" className="hud-panel shrink-0 cursor-pointer px-3! py-2! font-type text-xs text-paper hover:text-lamp">
        {keyOpen ? 'Hide key' : 'Map key'}
      </button>
      </div>
      )}
    </div>
  );
}

/** What is left of a line after its first `p` (0 to 1), by length. */
function ahead(pts: [number, number][], p: number): [number, number][] {
  const legs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i]![0], q[1] - pts[i]![1]));
  let left = legs.reduce((a, b) => a + b, 0) * p;
  for (let i = 0; i < legs.length; i++) {
    if (left < legs[i]!) {
      const k = legs[i]! > 0 ? left / legs[i]! : 0;
      return [[pts[i]![0] + (pts[i + 1]![0] - pts[i]![0]) * k, pts[i]![1] + (pts[i + 1]![1] - pts[i]![1]) * k], ...pts.slice(i + 1)];
    }
    left -= legs[i]!;
  }
  return [];
}

/** The first `p` (0 to 1) of a line, by length; nothing when that is too short to see. */
function travelled(pts: [number, number][], p: number): [number, number][] {
  const legs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i]![0], q[1] - pts[i]![1]));
  const total = legs.reduce((a, b) => a + b, 0);
  if (total * p < 6) return [];
  let left = total * p;
  const out: [number, number][] = [pts[0]!];
  for (let i = 0; i < legs.length; i++) {
    if (left >= legs[i]!) {
      out.push(pts[i + 1]!);
      left -= legs[i]!;
      continue;
    }
    const k = legs[i]! > 0 ? left / legs[i]! : 0;
    out.push([pts[i]![0] + (pts[i + 1]![0] - pts[i]![0]) * k, pts[i]![1] + (pts[i + 1]![1] - pts[i]![1]) * k]);
    break;
  }
  return out;
}

/** How the field draws each kind of force, small, for the key. */
function KindGlyph({ kind }: { kind: ForceKind }) {
  const c = 'var(--color-paper-dim)';
  const mark = (() => {
    switch (kind) {
      case 'CAVALRY':
        return [4, 11, 18].map((x) => <ellipse key={x} cx={x} cy="5" rx="2.6" ry="1.5" fill={c} />);
      case 'ARTILLERY':
        return [5, 16].map((x) => (
          <g key={x} stroke={c} strokeWidth="1.2" fill="none">
            <path d={`M${x - 3} 7L${x + 4} 2`} />
            <circle cx={x - 1.5} cy="6.5" r="1.9" />
          </g>
        ));
      case 'ARMOUR':
        return [2, 13].map((x) => <rect key={x} x={x} y="2.5" width="7.5" height="5" rx="1" fill={c} />);
      case 'WARSHIP':
      case 'TRANSPORT':
      case 'LANDING_CRAFT':
        return <path d={kind === 'LANDING_CRAFT' ? 'M5 2.5H17V7.5H5Z' : 'M2 5Q11 0.5 20 5Q11 9.5 2 5Z'} fill={kind === 'WARSHIP' ? c : 'none'} stroke={c} strokeWidth="1.1" />;
      case 'AIRCRAFT':
      case 'GLIDERS':
        return <path d="M4 5H18M12 1V9M5.5 3V7" stroke={c} strokeWidth={kind === 'GLIDERS' ? 1 : 1.5} fill="none" strokeLinecap="round" />;
      default:
        return [3, 8, 13, 18].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? 6.5 : 3.5} r={kind === 'ANIMALS' ? 1.2 : 1.6} fill={c} />);
    }
  })();
  return (
    <svg width="22" height="10" aria-hidden="true" className="shrink-0">
      {mark}
    </svg>
  );
}

function Dots({ color }: { color: string }) {
  return (
    <svg width="22" height="10" aria-hidden="true" fill={color}>
      {[3, 8, 13, 18].map((x) => (
        <circle key={x} cx={x} cy={3} r="1.7" />
      ))}
      {[5.5, 10.5, 15.5].map((x) => (
        <circle key={x} cx={x} cy={7.5} r="1.7" />
      ))}
    </svg>
  );
}

/** A wall, a building, a ditch: drawn in the hand of a sketch plan, never as if surveyed. */
function GroundMark({ mark, points }: { mark: DiagramMark; points: [number, number][] }) {
  const color = mark.allegiance ? COLOR[mark.allegiance] : 'var(--color-khaki)';
  const d = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  if (mark.shape === 'POINT') {
    const [x, y] = points[0]!;
    return <circle cx={x} cy={y} r="3" fill="none" stroke={color} strokeWidth="1.4" strokeOpacity="0.8" />;
  }
  if (mark.shape === 'AREA') return <path d={`${d}Z`} fill={color} fillOpacity="0.13" stroke={color} strokeOpacity="0.75" strokeWidth="1.4" strokeLinejoin="round" />;
  if (mark.shape === 'ARROW') {
    const [a, b] = [points.at(-2)!, points.at(-1)!];
    const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    return (
      <g>
        <path d={d} fill="none" stroke={color} strokeOpacity="0.7" strokeWidth="1.4" strokeDasharray="5 4" />
        <path d="M0 0L-8 -4L-8 4Z" fill={color} fillOpacity="0.8" transform={`translate(${b[0]} ${b[1]}) rotate(${ang})`} />
      </g>
    );
  }
  return <path d={d} fill="none" stroke={color} strokeOpacity="0.85" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />;
}
