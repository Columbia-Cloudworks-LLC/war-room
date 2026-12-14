import { eventSpan, momentAt, shotSeconds, type FlatShot, type Pose, type SquareHost } from '../../../../lib/replay';
import type { Replay } from '../../../../types/briefing';

type Point = [number, number];
export interface Ride {
  hosts: SquareHost[];
  from: Pose;
  to: Pose;
  start: number;
  contact: number;
  leave: number;
  end: number;
}

/** Join a charge, possibly several consecutive clashes, and the withdrawal
 * into one clock. A camera cut must never restart the riders' circuits. */
export function cavalryRuns(replay: Replay, shots: FlatShot[]) {
  const runs = new Map<string, Ride[]>();
  let seconds = 0;
  const times = shots.map(({shot}) => {
    const start = seconds;
    const length = shotSeconds(shot);
    seconds += length;
    return (u:number) => start + length*u;
  });
  if (shots.some(s => s.shot.events.some(e => e.formation === 'SQUARE'))) {
    for (const {index,shot} of shots) {
      const time = times[index]!;
      for (const event of shot.events) {
        if (event.kind !== 'CLASH') continue;
        const [a,b] = eventSpan(event);
        const mid = momentAt(replay,index,(a+b)/2);
        for (const id of event.forces ?? []) {
          const force = mid.byId.get(id);
          if (!force?.amid?.length) continue;
          const list = runs.get(id) ?? [];
          const previous = list.at(-1);
          const moves = shot.events.filter(e => e.kind === 'MOVE' && e.force === id);
          const charge = moves.find(e => e.pace === 'CHARGE' && Math.abs(eventSpan(e)[1]-a)<1e-6);
          const retreat = moves.find(e => e.pace === 'WITHDRAW' && eventSpan(e)[0]>=b);
          const start = charge ? eventSpan(charge)[0] : a;
          const end = retreat ? eventSpan(retreat)[1] : b;
          // When two wings ride together each takes the squares it was
          // assigned, instead of sending both through one another.
          const hosts = force.amid.filter(h => event.forces?.includes(h.forceId));
          const to = momentAt(replay,index,end).byId.get(id)!.pose;
          if (previous && previous.end === time(a) && !charge &&
              previous.hosts.every(h => hosts.some(x => x.forceId === h.forceId))) {
            previous.leave = time(b);
            previous.end = time(end);
            previous.to = to;
          } else {
            // Leave authored approach bends and formation changes in control
            // until the final approach, where the files peel away.
            const handoff = charge && (charge.via?.length || force.pose.arrangement) ? start+(a-start)*.68 : start;
            const from = momentAt(replay,index,handoff).byId.get(id)!.pose;
            list.push({hosts,from,to,start:time(handoff),contact:time(a),leave:time(b),end:time(end)});
          }
          runs.set(id,list);
        }
      }
    }
  }
  return {runs,times};
}

export interface Square {
  x: number; y: number;
  ux: number; uy: number;
  nx: number; ny: number;
  pitch: number; w: number; d: number; back: number;
  rear: boolean;
}

const clamp = (x:number) => Math.max(0,Math.min(1,x));

/** A rounded rectangle at constant arc speed. Begin halfway along the
 * left flank, ride away from the approach, come back down the right. */
function circuit(a:number, b:number, radius:number, turns:number): Point {
  const x = a-radius, y = b-radius, arc = radius*Math.PI/2;
  const half = 2*(x+y+arc);
  const sign = Math.floor(turns*2)%2 ? -1 : 1;
  let s = (turns*2%1)*half;
  if (s < y) return [-sign*a,-sign*s];
  s -= y;
  if (s < arc) return [-sign*(x+radius*Math.cos(s/radius)),-sign*(y+radius*Math.sin(s/radius))];
  s -= arc;
  if (s < 2*x) return [sign*(s-x),-sign*b];
  s -= 2*x;
  if (s < arc) return [sign*(x+radius*Math.sin(s/radius)),-sign*(y+radius*Math.cos(s/radius))];
  return [sign*a,sign*(s-arc-y)];
}

/** All dimensions are in the host square's local axes. Finish the lateral
 * move before reaching the first rank, then follow the clear lane straight
 * to the tangent of the circuit. The same curve reversed brings riders out. */
function approach(x:number,y:number,lane:number,clear:number,t:number,speed:number): Point {
  const p = clamp(t);
  const depth = y*(1-p)**2*(1+2*p) + Math.min(speed,2*y)*p*p*(1-p);
  const u = clamp((y-depth)/Math.max(1,y-clear));
  return [x+(lane-x)*u*u*(3-2*u),depth];
}

export function riderPath(ride:Ride, square:Square, from:Point, to:Point, file:number, seed:number) {
  const g = square;
  const direction = g.rear ? -1 : 1;
  const radius = Math.min(g.pitch-g.w,g.back-g.d)*(.41+.05*seed);
  const a = g.w/2+radius, b = g.d/2+radius;
  const clear = (g.rear ? g.back : 0) + b + g.pitch*.28;
  const duration = ride.leave-ride.contact;
  const turns = Math.max(1,Math.round(duration/5))+.5;
  const spacing = Math.min(duration/turns, (ride.contact-ride.start)*.6, (ride.end-ride.leave)*.85);
  const stagger = (file-.5+.06*(seed-.5))*spacing;
  const enter = ride.contact+stagger, exit = ride.leave+stagger;
  const speed = (2*(g.w+g.d)+2*Math.PI*radius)*turns/duration;
  const local = ([x,y]:Point):Point => [(x-g.x)*g.ux+(y-g.y)*g.uy,(x-g.x)*g.nx+(y-g.y)*g.ny];
  const start = local(from), end = local(to);
  return (time:number):Point => {
    if (time <= ride.start) return from;
    if (time >= ride.end) return to;
    let point: Point;
    if (time < enter) {
      const span = enter-ride.start;
      point = approach(...start,-direction*a,clear,(time-ride.start)/span,speed*span);
    } else if (time > exit) {
      const span = ride.end-exit;
      point = approach(...end,direction*a,clear,(ride.end-time)/span,speed*span);
    } else {
      // A file stretches out once clear of the entrance. Bring it back
      // together before leaving, matching the lane speed at both joins.
      const u = (time-enter)/duration;
      const spread = (file-.5)*(1-spacing*turns/duration);
      const phase = (.085*(seed-.5)-spread)*Math.sin(Math.PI*u)**2;
      point = circuit(a,b,radius,turns*u+phase);
      point[0] *= direction;
    }
    const [u,v] = point;
    return [g.x+u*g.ux+v*g.nx,g.y+u*g.uy+v*g.ny];
  };
}
