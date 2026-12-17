import type { FieldInput } from './field';

type Point = [number,number];

export type Breach = {
  attacker: string;
  defender: string;
  /** Path in metres east and south of the gate. Entry is inside. */
  approach: Point[];
  entry: Point;
  begin: number;
  end: number;
};

const clamp = (p:number) => Math.max(0,Math.min(1,p));

/** Length-weighted interpolation keeps the file moving evenly around corners. */
export function along(points:Point[], progress:number):Point {
  const lengths=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i]![0],y-points[i]![1]));
  let remaining=clamp(progress)*lengths.reduce((a,b)=>a+b,0);
  for(const [i,length] of lengths.entries()){
    if(length && remaining<=length){
      const [x,y]=points[i]!, [u,v]=points[i+1]!;
      return [x+(u-x)*remaining/length,y+(v-y)*remaining/length];
    }
    remaining-=length;
  }
  return points[points.length-1]!;
}

// A visual subdivision of an existing attacking force. No changes to the roster,
// simulation or loss totals. All stages reconstruct directly from shot time.
export function drawBreach(c:CanvasRenderingContext2D,input:FieldInput){
  if(!input.breach)return;
  const {cue,gate,u,forced}=input.breach;
  const attacker=input.moment.byId.get(cue.attacker);
  const defender=input.moment.byId.get(cue.defender);
  if(!attacker?.presence || !defender?.presence || !(cue.begin<forced && forced<cue.end))return;
  const m=input.kmToPx(.001);
  if(m<.27)return;
  const p=clamp((u-cue.begin)/(forced-cue.begin));
  const q=clamp((u-forced)/(cue.end-forced));
  c.save();
  c.translate(...input.at(gate));
  c.scale(m,m);
  const opacity=clamp((m-.27)*5);
  c.globalAlpha=opacity;
  // Gate leaves swing inward between the two fixed piers.
  for(const side of [-1,1]){
    c.save();
    c.translate(side*6,0);
    c.rotate(-side*clamp(q*5)*1.35);
    c.fillStyle='#3b2515';
    c.fillRect(side<0?0:-6,-2,6,5);
    c.fillStyle='#bf9456';
    c.fillRect(side<0?0:-6,-2,6,1);
    c.restore();
  }
  const route:Point[]=[...cue.approach,[0,-5]];
  for(let i=0;i<12;i++){
    const row=Math.floor(i/2), lane=i%2?1:-1;
    const t=clamp((q-row*.045)*2.6);
    const [x,y]=q ? along([along(route,1-row*.022),cue.entry],t) : along(route,p-row*.022);
    const fall=clamp((q-.54-row*.052)*6);
    c.globalAlpha=opacity*clamp(p*8)*(1-fall*.85);
    c.fillStyle='#211812';
    c.beginPath(); c.arc(x+lane*(2+t*4),y-row*4*t,3.1,0,Math.PI*2); c.fill();
    c.fillStyle=fall>.5?'#642e1e':input.colors[attacker.force.allegiance];
    c.beginPath(); c.arc(x+lane*(2+t*4),y-row*4*t-1,2.35,0,Math.PI*2); c.fill();
    c.fillStyle='#fff1c4';
    c.fillRect(x+lane*(2+t*4)-1,y-row*4*t-3,2,1);
  }
  if(!input.calm){
    for(const [x,y,start] of [[0,0,0],[-16,28,.48],[14,32,.59],[-15,24,.71]] as const){
      const age=(q-start)*3.8;
      if(age<=0 || age>=1)continue;
      c.globalAlpha=opacity*(1-age);
      const cx=x+age*10, cy=y-age*16, r=5+age*22;
      const smoke=c.createRadialGradient(cx,cy,0,cx,cy,r);
      smoke.addColorStop(0,age<.13?'#ffda76':'#fff6df');
      smoke.addColorStop(1,'#eee5ca00');
      c.fillStyle=smoke;c.fillRect(cx-r,cy-r,r*2,r*2);
    }
  }
  c.restore();
}
