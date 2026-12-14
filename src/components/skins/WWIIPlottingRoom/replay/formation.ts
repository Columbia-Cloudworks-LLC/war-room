import type { FormationKey } from '../../../../types/briefing';
import type { Pose } from '../../../../lib/replay';
import type { FieldInput } from './field';

type XY = [number, number];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const radians = Math.PI / 180;

/** Signed distance along the actual leg, so a route can even double back over itself.
 * Continue the end tangents beyond the route so ranks never pile up at a halt. */
function road(points: XY[], leg: number, cx: number, cy: number, heading: number) {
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
  return (offset: number): XY => {
    const d = origin + offset;
    const l = legs.find(s => d <= s.end) ?? legs.at(-1);
    if (!l) return [Math.sin(heading)*offset,-Math.cos(heading)*offset];
    return [l.x+(d-l.start)*l.dx,l.y+(d-l.start)*l.dy];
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

/** Compute every slot from shot time alone. The leading ranks change first. */
export function formationLayout(pose: Pose, arrangement: NonNullable<Pose['arrangement']>, seed: Float32Array,
  spacing: number, input: Pick<FieldInput,'at'|'northAt'>) {
  const {track, u, route, leg} = arrangement;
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
  let rx = 0, ry = 0;
  for (let i=0; i<seed.length; i++) {
    const delay = Math.floor(i/a.files) / Math.max(1,Math.ceil(seed.length/a.files)-1) * .32;
    const p = clamp((progress-delay)/(a.files >= seed.length ? 1 : .68));
    const t = p*p*(3-2*p);
    const from = place(a,i,seed.length,seed[i]!);
    const to = place(b,i,seed.length,seed[i]!);
    const across = mix(from[0],to[0],t)*spacing;
    const along = mix(from[1],to[1],t)*spacing;
    const [x,y] = sample(along);
    const [x0,y0] = sample(along-spacing);
    const [x1,y1] = sample(along+spacing);
    const tangent = Math.atan2(x1-x0,y0-y1);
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
    rx = Math.max(rx,Math.abs(sx));
    ry = Math.max(ry,Math.abs(sy));
  }
  return {cx,cy,fx:Math.sin(heading),fy:-Math.cos(heading),slots,angles,rx:rx+6,ry:ry+6};
}
