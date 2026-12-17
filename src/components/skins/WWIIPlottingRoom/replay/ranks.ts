import type { ForceMoment } from '../../../../lib/replay';
import { travelProgress } from '../../../../lib/replay';
import type { FieldInput } from './field';
import { standard } from './direction';

type Formation = { cx:number; cy:number; fx:number; fy:number };
type Standard = Parameters<typeof standard>[1];

export type RankStyle = {
  /** Typical interval between groups on an authored frontage, in km. */
  spacing: number;
  /** Transition to the individual figures, in screen pixels per kilometre. */
  detail: [number,number];
  defenses?: Record<string,[number,number,number,number][]>;
};

export function perimeter(f:ForceMoment,style:RankStyle) {
  if(!f.force.position || f.status!=='FORMED' || f.pace || f.pose.front ||
      f.pose.position.lat!==f.force.position.lat || f.pose.position.lon!==f.force.position.lon)return;
  return style.defenses?.[f.force.forceId];
}

export function rankOpacity(km:number, style:RankStyle) {
  const [start,end]=style.detail;
  const p=Math.max(0, Math.min(1,(km-start)/(end-start)));
  return 1-p*p*(3-2*p);
}

/** The same ground is covered by each file. A slight delay in the rear
 * ranks during acceleration disappears at the exact historical endpoint. */
export function lag(progress:number, delay:number, pace:NonNullable<ForceMoment['pace']>) {
  const phase=progress-delay*4*progress*(1-progress);
  return travelProgress(pace,progress)-travelProgress(pace,phase);
}

function block(c:CanvasRenderingContext2D, width:number, depth:number, color:string, kind:string) {
  const x=-width/2, y=-depth/2;
  c.fillStyle='#251d17a8';
  c.fillRect(x+1.6,y+2.4,width,depth);
  c.fillStyle='#221b16';
  c.fillRect(x-.55,y-.55,width+1.1,depth+1.1);
  c.fillStyle=color;
  c.fillRect(x,y,width,depth);
  c.fillStyle='#ffffdc53';
  c.fillRect(x,y,width,1.15);
  c.fillStyle='#16101778';
  c.fillRect(x,-y-1.5,width,1.5);
  c.strokeStyle='#fff0c5';
  c.lineWidth=.65;
  c.strokeRect(x,y,width,depth);
  if(kind==='ARTILLERY'){
    c.fillStyle='#262222';
    c.fillRect(-1,y-5,2,depth+5);
    c.fillRect(-4,y+1,8,2);
  }else if(kind==='CAVALRY'){
    c.fillStyle='#fff2cd';
    c.beginPath(); c.moveTo(x,y); c.lineTo(-x,-y); c.lineTo(x,-y); c.fill();
  }else{
    c.fillStyle='#f8db9e96';
    c.fillRect(x,-.4,width,.8);
    if(width>11) {
      c.fillStyle='#19121580';
      for(let i=x+1.3;i<-x-1;i+=2.4) {
        c.fillRect(i,y+1.1,.85,1.2);
        c.fillRect(i,-y-2.4,.85,1.2);
      }
    }
  }
}

export function drawRanks(c:CanvasRenderingContext2D, f:ForceMoment, lay:Formation, input:FieldInput,
  style:RankStyle, color:string, flag:Standard|undefined) {
  const {at,kmToPx}=input;
  const km=kmToPx(1);
  const {kind,strength}=f.force;
  const walls=perimeter(f,style);
  if(walls){
    const m=km/1000;
    for(const [x,y,u,v] of walls){
      const length=Math.hypot(u-x,v-y)*m;
      c.save();
      c.translate(lay.cx+(x+u)*m/2,lay.cy+(y+v)*m/2);
      c.rotate(Math.atan2(v-y,u-x));
      block(c,Math.max(3,length*.9*f.fraction),Math.max(2.2,m*12),color,kind);
      c.restore();
    }
    return;
  }
  const guns=kind==='ARTILLERY';
  const horse=kind==='CAVALRY';
  const front=f.breakingFrom?.front ?? f.pose.front;
  const scatter = f.breakingFrom ? Math.min(1,f.change*2.4) : 0;
  const a=front && at(front[0]), b=front && at(front[1]);
  const span=a && b ? Math.hypot(b[0]-a[0],b[1]-a[1]) : 0;
  const angle=a && b && span>.1 ? Math.atan2(b[1]-a[1],b[0]-a[0]) : Math.atan2(lay.fy,lay.fx)+Math.PI/2;
  const facing=Math.cos(angle)*lay.fy-Math.sin(angle)*lay.fx>0 ? 1 : -1;
  // Counts are visual groups, never a claim about a unit's exact order of battle.
  const mass=guns?1:strength===undefined?2:strength>=9000?3:strength>=1800?2:1;
  const column=!front && !!(f.breakingFrom ?? f.pose).route && !horse && !guns;
  const scale=Math.min(1.55,Math.max(.48,Math.sqrt(km/245)));
  const files=front ? Math.max(1,Math.min(18,Math.round(span/(km*style.spacing)))) :
    column ? (mass===3?2:1) : mass+(horse?1:0);
  const rows=column ? mass+2 : horse ? 2 : mass;
  const pitch=front ? Math.max(5,span/files) : scale*18;
  const depth=(guns?6:horse?7:6.4)*scale;
  const width=Math.max(3,Math.min(30*scale,pitch*.81));
  const route=f.pose.route;
  const leg=f.pose.leg ?? 0;
  const start=route?.[leg], end=route?.[leg+1];
  const p=start && at(start), q=end && at(end);
  const length=p&&q?Math.hypot(q[0]-p[0],q[1]-p[1]):0;
  const dx=p&&q&&length ? (q[0]-p[0])/length : 0;
  const dy=p&&q&&length ? (q[1]-p[1])/length : 0;
  const movement=f.motion && !input.calm ? f.motion.progress : 0;
  const weight=Math.sin(movement*Math.PI);
  const contact=input.moment.active.some(a=>a.event.kind==='CLASH' && a.event.forces?.includes(f.force.forceId));
  const compression=contact?.78:1;
  const spacing=depth*(column?1.56:1.32)*compression;
  c.save();
  if (f.breakingFrom && a && b) {
    const [x,y]=at(f.breakingFrom.position);
    c.translate((a[0]+b[0])/2+lay.cx-x,(a[1]+b[1])/2+lay.cy-y);
  } else c.translate(lay.cx,lay.cy);
  c.rotate(angle);
  const vx=dx*Math.cos(angle)+dy*Math.sin(angle);
  const vy=dy*Math.cos(angle)-dx*Math.sin(angle);
  for(let i=0;i<files;i++){
    const wing=(i+.5)/files-.5;
    const wave=Math.sin(i*2.41+files)*.5+.5;
    const fill=f.fraction*rows;
    for(let j=rows-1;j>=0;j--){
      const present=Math.min(1,fill-j);
      if(present<=.03) continue;
      const delay=.012+wave*.018+.042*j/rows+.024*Math.abs(wing);
      const back=f.pace && movement ? lag(movement,delay,f.pace)*Math.min(length,km*.86) : 0;
      const x=wing*files*pitch-vx*back;
      const y=-facing*((front?j:j-(rows-1)/2)*spacing+wave*scale*1.8)-vy*back;
      c.save();
      if (scatter) {
        // The flanks lose alignment at different times and peel back from the line.
        const disorder=scatter*(.45+wave);
        c.translate(x+disorder*(wing*24-j*2),y+disorder*(wave-.5)*35);
        c.rotate(disorder*Math.sin(i*3.73+j)*.92);
      } else c.translate(x,y);
      // Earth kicked up behind moving ranks, never in front of the charge.
      if(j===rows-1 && weight>.01 && length>0) {
        const radius=width*(horse?1.45:1.1);
        const tx=-vx*radius*.75,ty=-vy*radius*.75;
        const dust=c.createRadialGradient(tx,ty,0,tx,ty,radius);
        dust.addColorStop(0,'#dfc691b8');
        dust.addColorStop(1,'#b89a6400');
        c.fillStyle=dust;
        const alpha=c.globalAlpha;
        c.globalAlpha=alpha*weight*(horse?.83:.5);
        c.fillRect(tx-radius,ty-radius,radius*2,radius*2);
        c.globalAlpha=alpha;
      }
      if(facing>0)c.rotate(Math.PI);
      block(c,width*Math.sqrt(present),depth*Math.sqrt(present),color,kind);
      c.restore();
    }
  }
  c.restore();
  if(flag && km>60 && !scatter) {
    c.save();
    c.globalAlpha*=Math.min(1,(km-60)/30);
    // Put the standard behind south-based attackers, clear of the objective.
    const rear=lay.fy<-.3 && km>300 ? Math.min(1,(km-300)/160) : 0;
    c.translate(lay.cx,lay.cy-3+rear*(rows*spacing+32));
    c.scale(Math.min(1.13,scale),Math.min(1.13,scale));
    standard(c,flag);
    c.restore();
  }
}
