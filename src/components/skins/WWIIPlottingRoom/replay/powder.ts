import type { FieldInput, Drawn } from './field';
import { perimeter } from './ranks';
import { rng } from '../seeded';

/** Persistent parts of the action. Derive age from each event independently,
 * so simultaneous fire and contact survive a pause, a cut or a direct link. */
export function powder(c: CanvasRenderingContext2D, input: FieldInput, ranks: Map<string, Drawn>) {
  const {moment,at,kmToPx,w,h} = input;
  const scale = Math.min(1.7,Math.max(.65,kmToPx(.003)));
  function puff(x:number,y:number,r:number,color:string,opacity:number) {
    if (x < -r || y < -r || x>w+r || y>h+r || opacity<=0) return;
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(.52,color+'91');
    g.addColorStop(1,color+'00');
    c.fillStyle=g;
    c.globalAlpha=Math.min(1,opacity);
    c.fillRect(x-r,y-r,r*2,r*2);
  }
  c.save();
  for(const {event:e,p,key} of moment.active) {
    const random=rng(key);
    const fade=Math.min(1,p*14,(1-p)*8);
    if(e.kind==='FIRE' && e.force && e.target) {
      const f=moment.byId.get(e.force);
      const a=ranks.get(e.force), b=ranks.get(e.target);
      if(!f || !a || !b) continue;
      const guns=e.weapon==='ARTILLERY';
      if(!guns && e.weapon!=='MUSKETRY' && e.weapon!=='RIFLES') continue;
      const front=f.pose.front?.map(at);
      const dx=b.x-a.x, dy=b.y-a.y;
      const range=Math.max(1,Math.hypot(dx,dy));
      const breadth=Math.max(12,Math.min(100,Math.hypot(a.rx,a.ry)));
      const walls=input.ranks && perimeter(f,input.ranks);
      const count=guns?10:16;
      for(let i=0;i<count;i++){
        const k=(i+.5)/count;
        const wall=walls?.[i%(walls?.length || 1)];
        const fraction=walls ? (Math.floor(i/walls.length)+.5)/Math.ceil(count/walls.length) : 0;
        const x=wall ? a.x+input.kmToPx(.001)*(wall[0]+fraction*(wall[2]-wall[0])) : front ? front[0]![0]*(1-k)+front[1]![0]*k : a.x+dy/range*(k-.5)*breadth*1.6;
        const y=wall ? a.y+input.kmToPx(.001)*(wall[1]+fraction*(wall[3]-wall[1])) : front ? front[0]![1]*(1-k)+front[1]![1]*k : a.y-dx/range*(k-.5)*breadth*1.6;
        const age=p*3-(guns ? random()*.85 : k*.23);
        const phase=age-Math.floor(age);
        const radius=(guns?11:7)*scale;
        const tx=b.x+(random()-.5)*Math.max(15,b.rx*1.8);
        const ty=b.y+(random()-.5)*Math.max(10,b.ry*1.8);
        if(age<0) continue;
        if(!input.calm && phase<.085)
          puff(x+dx/range*7,y+dy/range*7,radius,'#fff4af',fade);
        const reach=scale*(5+phase*12);
        puff(x+dx/range*reach+phase*radius,y+dy/range*reach-phase*radius,
          radius*(.55+phase*1.55),'#f7efda',fade*(1-phase)*.91);
        if(guns && phase>.27){
          puff(tx,ty,radius*(.4+phase),'#59402a',fade*(1-phase));
          puff(tx+4,ty-phase*16,radius*1.3,'#cfb593',fade*(1-phase)*.9);
        }
      }
    } else if(e.kind==='CLASH' && e.forces){
      const a=ranks.get(e.forces[0]!), b=ranks.get(e.forces[1]!);
      if(!a || !b) continue;
      const radius=Math.min(60,Math.max(12,Math.hypot(b.rx,b.ry)));
      for(let i=0;i<14;i++){
        const x=(a.x+b.x)/2+(random()-.5)*radius*1.8;
        const y=(a.y+b.y)/2+(random()-.5)*radius;
        puff(x+p*7,y-p*10,(6+random()*11)*scale,'#dbc499',fade*.45);
      }
    }
  }
  c.restore();
}
