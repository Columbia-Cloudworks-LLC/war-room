import type { FormationKey } from '../../../../types/briefing';
import type { Pose } from '../../../../lib/replay';
import type { FieldInput } from './field';

type XY = [number, number];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const radians = Math.PI / 180;

/** Signed distance along the actual leg, so a route can even double back over itself.
 * Continue the end tangents beyond the route so ranks never pile up at a halt. */
export function road(points: XY[], leg: number, cx: number, cy: number, heading: number) {
  const legs: { x:number; y:number; start:number; end:number; dx:number; dy:number }[] = [];
  let length = 0, origin = 0;
  for (let i = 0; i + 1 < points.length; i++) {
    const [x,y] = points[i]!;
    const dx = points[i+1]![0]-x, dy = points[i+1]![1]-y;
    const len = Math.hypot(dx,dy);
    if (i === leg) origin = length + Math.hypot(cx-x,cy-y);
    if (!len) continue;
    legs.push({ x:x-cx, y:y-cy, start:length, end:length+len, dx:dx/len, dy:dy/len });
    length += len;
  }
  // Round just the bend shared by two legs. Cap the radius at half a
  // leg so adjacent turns meet without skipping a short stretch of road.
  return (offset: number, radius: number): [number, number, number] => {
    const d = origin + offset;
    const index = legs.findIndex(s => d <= s.end);
    const l = legs[index] ?? legs.at(-1);
    if (!l) return [Math.sin(heading)*offset,-Math.cos(heading)*offset,heading];
    const x = l.x+(d-l.start)*l.dx, y = l.y+(d-l.start)*l.dy;
    const corner = d < (l.start+l.end)/2 ? index : index+1;
    const a = legs[corner-1], b = legs[corner];
    if (a && b) {
      const r = Math.min(radius,(a.end-a.start)/2,(b.end-b.start)/2);
      const delta = d-a.end;
      if (Math.abs(delta) < r) {
        const t = (delta/r+1)/2;
        const bend = (r-Math.abs(delta))**2/(4*r);
        const turn = Math.atan2(a.dx*b.dy-a.dy*b.dx,a.dx*b.dx+a.dy*b.dy);
        return [x+(b.dx-a.dx)*bend,y+(b.dy-a.dy)*bend,
          Math.atan2(a.dx,-a.dy)+turn*t*t*(3-2*t)];
      }
    }
    return [x,y,Math.atan2(l.dx,-l.dy)];
  };
}

/** Stable row-major identities. The last incomplete rank dresses on its centre. */
function place(k: FormationKey, i: number, n: number, seed: number): XY {
  const row = Math.floor(i/k.files);
  const rows = Math.ceil(n/k.files);
  const width = Math.min(k.files,n-row*k.files);
  const file = i%k.files - (width-1)/2 + (k.stagger && rows > 1 ? (row%2 ? .25 : -.25) : 0);
  const depth = (r: number) => r*k.distance + (k.group ? Math.floor(r/k.group)*k.gap : 0);
  const angle = seed * Math.PI * 2;
  const scatter = k.disorder * (0.35 + (seed*71)%1);
  return [file*k.interval + Math.cos(angle)*scatter, depth(rows-1)/2-depth(row)+Math.sin(angle)*scatter];
}

// Resolve close neighbours from this frame's targets alone. Accumulate both
// halves of each correction before moving anyone so the centre stays put.
function separate(slots: Float32Array, distance: number) {
  const order = Array.from({length: slots.length/2}, (_, i) => 2*i);
  const shift = new Float32Array(slots.length);
  for (let pass = 0; pass < 4; pass++) {
    shift.fill(0);
    order.sort((i,j) => slots[i]! - slots[j]! || i-j);
    let crowded = false;
    for (let a = 0; a < order.length; a++) {
      const i = order[a]!;
      for (let b = a+1; b < order.length; b++) {
        const j = order[b]!;
        const dx = slots[j]! - slots[i]!;
        if (dx >= distance) break;
        const dy = slots[j+1]! - slots[i+1]!;
        const d2 = dx*dx + dy*dy;
        if (d2 >= distance*distance) continue;
        const d = Math.sqrt(d2);
        const push = .4*(distance-d);
        const x = d ? push*dx/d : push;
        const y = d ? push*dy/d : 0;
        shift[i] = shift[i]! - x;
        shift[j] = shift[j]! + x;
        shift[i+1] = shift[i+1]! - y;
        shift[j+1] = shift[j+1]! + y;
        crowded = true;
      }
    }
    if (!crowded) break;
    for (let i=0; i<slots.length; i++) slots[i] = slots[i]! + shift[i]!;
  }
}

/** Compute every slot from shot time alone. The leading ranks change first. */
export function formationLayout(pose: Pose, arrangement: NonNullable<Pose['arrangement']>, seed: Float32Array,
  spacing: number, input: Pick<FieldInput,'at'|'northAt'>) {
  const {track, u} = arrangement;
  const {route, leg} = pose;
  const {keys} = track;
  const next = keys.findIndex(k => k.time > u);
  const a = keys[next < 0 ? keys.length-1 : next-1]!;
  const b = keys[next] ?? a;
  const progress = a === b ? 0 : (u-a.time)/(b.time-a.time);
  const [cx,cy] = input.at(pose.position);
  const north = input.northAt(pose.position);
  const heading = (pose.headingDeg+north)*radians;
  const sample = road(route?.map(input.at) ?? [],leg ?? 0,cx,cy,heading);
  const slots = new Float32Array(seed.length*2);
  const angles = new Float32Array(seed.length);
  let clearance = 1.12;
  for (let i=0; i<seed.length; i++) {
    // Open space lengthwise before merging files. Reverse the sequence
    // when deploying so the rear doesn't run through the leading ranks.
    const delay = i / Math.max(1,seed.length-1) * .12;
    const p = clamp((progress-delay)/.88);
    const t = p*p*(3-2*p);
    clearance = Math.min(clearance, mix(a.interval,b.interval,t), mix(a.distance,b.distance,t));
    const from = place(a,i,seed.length,seed[i]!);
    const to = place(b,i,seed.length,seed[i]!);
    const lead = Math.sign(a.files-b.files)*t*(1-t)*.8;
    const across = mix(from[0],to[0],t-lead)*spacing;
    const along = mix(from[1],to[1],t+lead)*spacing;
    const halfWidth = mix((a.files-1)*a.interval,(b.files-1)*b.interval,t-lead)/2;
    const [x,y,tangent] = sample(along,spacing*(1.5+halfWidth*1.6));
    const first = a.facing === undefined ? tangent : (a.facing+north)*radians;
    const last = b.facing === undefined ? tangent : (b.facing+north)*radians;
    const angle = first + t*Math.atan2(Math.sin(last-first),Math.cos(last-first));
    const dx = Math.sin(angle), dy = -Math.cos(angle);
    const follow = mix(Number(a.facing===undefined),Number(b.facing===undefined),t);
    const sx = mix(dx*along,x,follow)-dy*across;
    const sy = mix(dy*along,y,follow)+dx*across;
    slots[i*2] = sx;
    slots[i*2+1] = sy;
    angles[i] = angle-Math.PI/2;
  }
  const reshaping = a.files !== b.files && progress > 0;
  if (reshaping || a.disorder || b.disorder || (route && route.length > 2)) {
    separate(slots, spacing * clearance);
  }
  let rx = 0, ry = 0;
  for (let i=0; i<slots.length; i+=2) {
    rx = Math.max(rx,Math.abs(slots[i]!));
    ry = Math.max(ry,Math.abs(slots[i+1]!));
  }
  return {cx,cy,fx:Math.sin(heading),fy:-Math.cos(heading),slots,angles,rx:rx+6,ry:ry+6};
}
