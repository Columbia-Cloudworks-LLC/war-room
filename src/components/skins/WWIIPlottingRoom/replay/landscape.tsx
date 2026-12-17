import { useLayoutEffect, useMemo, useRef } from 'react';
import type { GeoPoint, DiagramMark, TheaterId } from '../../../../types/briefing';
import { siteSprite, type Sites } from './settlements';
import { rng } from '../seeded';

import { canopy, countryside, skylight, type Countryside } from './countryside';

type XY = [number,number];

type Landscape = Countryside & {
  origin: GeoPoint;
  sites: Sites;
  gardens: string[];
  trees: Record<string,'wood'|'orchard'>;
  roads: string[];
  lightSpanKm: number;
};

// Decorative textures only. Landmarks are keyed to the replay's own geography.
export const landscapes: Partial<Record<TheaterId, Landscape>> = {
  BELGIAN_BRABANT: {
    soil:[168,165,96], seed:'brabant', spanKm:5.2, lightSpanKm:13.8, hedgeDensity:.19, groveDensity:.095,
    origin: { lat: 50.68, lon: 4.41 },
    sites: {
      Hougoumont:{lat:50.670778,lon:4.394438,kind:'estate'},
      'La Haye Sainte':{lat:50.678016,lon:4.411623,kind:'farm'},
      Plancenoit:{lat:50.660768,lon:4.430009,kind:'village',radius:340,bearing:-.27},
      'La Belle Alliance':{lat:50.668325,lon:4.413453,kind:'inn',bearing:-.18},
      'Mont-Saint-Jean':{lat:50.6895,lon:4.4074,kind:'village',radius:265,bearing:-.36},
      Papelotte:{lat:50.6801,lon:4.4341,kind:'farm',bearing:.4},
      'Le Caillou':{lat:50.64609,lon:4.42074,kind:'farm',bearing:.25},
      "Braine-l'Alleud":{lat:50.68287,lon:4.36927,kind:'village',radius:420,bearing:.65},
      Maransart:{lat:50.66037,lon:4.46149,kind:'village',radius:220,bearing:.19},
    },
    gardens:['Walled garden','Kitchen garden'],
    trees: {Wood:'wood','Great orchard':'orchard',Orchard:'orchard'},
    roads: ['Ohain road'],
    palette: ['#a59e65','#989956','#aaa66e','#bdae78','#9a9e64','#8e9458','#bab078','#a3a36b','#8b905e'],
  },
};

// Trees have a fixed spacing in metres, independent of camera scale.
// Clip by trunk location, allowing branches to overhang the surveyed boundary.
function stand(mark:DiagramMark, kind:'wood'|'orchard') {
  const west=Math.min(...mark.points.map(p=>p.lon)), north=Math.max(...mark.points.map(p=>p.lat));
  const metres=111200, longitude=metres*Math.cos(north*Math.PI/180);
  const points=mark.points.map(p=>[(p.lon-west)*longitude,(north-p.lat)*metres] as XY);
  const width=Math.max(...points.map(p=>p[0])), height=Math.max(...points.map(p=>p[1]));
  if(!width || !height) return;
  const image=document.createElement('canvas');
  const resolution=Math.min(3,1536/Math.max(width,height));
  const pad=10;
  image.width=Math.ceil((width+pad*2)*resolution);
  image.height=Math.ceil((height+pad*2)*resolution);
  const c=image.getContext('2d')!;
  const boundary=new Path2D();
  for(const p of points) boundary.lineTo(...p);
  boundary.closePath();
  const r=rng(mark.label!);
  const wood=kind==='wood';
  const pitch=Math.max(wood?5.8:13,Math.max(width,height)/140);
  const crowns: [number,number,number][]=[];
  for(let y=0;y<height;y+=pitch) for(let x=0;x<width;x+=pitch) {
    const a=x+pitch*(.5+(r()-.5)*(wood?1.9:.42));
    const b=y+pitch*(.5+(r()-.5)*(wood?1.9:.42));
    if(!c.isPointInPath(boundary,a,b) || r()<(wood?.035:.09)) continue;
    const edge=Math.min(a,b,width-a,height-b);
    // Vary canopy density along the margin without moving the mapped footprint.
    const clearing=9+6*Math.sin(a*.058+b*.031)+5*Math.cos(a*.03-b*.082);
    if(wood && edge<clearing+8 && r()>.07+Math.max(0,edge-clearing)*.11) continue;
    crowns.push([a,b,(wood?4.2:3)+r()*2.6]);
  }
  c.scale(resolution,resolution);
  c.translate(pad,pad);
  c.fillStyle=wood?'#4b50231f':'#66773544';
  c.fill(boundary);
  if(!wood){
    c.save(); c.clip(boundary);
    for(let x=0;x<width;x+=pitch){
      c.fillStyle='#633f2780';c.fillRect(x,0,pitch*.83,height);
      c.fillStyle='#dcc687aa';c.fillRect(x,0,1,height);
    }
    c.restore();
    c.strokeStyle='#524531';c.lineWidth=2;c.stroke(boundary);
  }
  for(const [x,y,radius] of crowns){
    canopy(c,r,x,y,radius);
    // Small overlapping sunlit boughs break the circular silhouette.
    for(let i=0;i<4;i++){
      const a=i*1.57+r()*.6;
      c.fillStyle=['#858946','#626d35','#48502a','#9b9956'][i]!;
      c.beginPath();c.arc(x+Math.sin(a)*radius*.68,y-Math.cos(a)*radius*.68,radius*(.29+r()*.28),0,Math.PI*2);c.fill();
    }
  }
  return {image,pad,width,height};
}

export function LandscapeLayer({art,at,km,w,h,marks}:{
  art:Landscape;at:(p:GeoPoint)=>XY;km:number;w:number;h:number;marks:DiagramMark[];
}) {
  const sites=useMemo(()=>Object.values(art.sites).map(siteSprite),[art]);
  const buildings=useRef<HTMLCanvasElement>(null);
  const tile=useMemo(()=>countryside(art),[art]);
  const stands=useMemo(()=>marks.map(m=> {
    const kind=m.label && art.trees[m.label];
    return kind ? stand(m,kind) : undefined;
  }),[marks,art]);
  const light=useMemo(()=>skylight(art.seed),[art]);
  const ref=useRef<HTMLCanvasElement>(null);
  // Projection on a flat sheet is completely specified by origin and scale.
  const [ox,oy]=at(art.origin);
  useLayoutEffect(()=>{
    const c=ref.current!.getContext('2d')!;
    c.resetTransform();
    const repeat=c.createPattern(tile,'repeat')!;
    const s=km*art.spanKm/tile.width;
    repeat.setTransform(new DOMMatrix([s,0,0,s,ox,oy]).rotate(-19));
    c.fillStyle=repeat;
    c.fillRect(0,0,w,h);
    for(const [index,mark] of marks.entries()){
      if(!mark.label) continue;
      const road=art.roads.includes(mark.label);
      const garden=art.gardens.includes(mark.label);
      if(!road&&!garden&&!stands[index]) continue;
      const pts=mark.points.map(at);
      c.save();
      c.beginPath();
      for(const p of pts)c.lineTo(...p);
      if(garden){
        c.closePath();
        c.fillStyle='#999153';
        c.fill();
        c.strokeStyle='#513f29';
        c.lineWidth=Math.max(1,km*.004);
        c.stroke();
        c.clip();
        const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
        const left=Math.min(...xs),top=Math.min(...ys);
        const dx=(Math.max(...xs)-left)/4,dy=(Math.max(...ys)-top)/2;
        const bed=rng(mark.label);
        for(let row=0;row<2;row++)for(let col=0;col<4;col++){
          const x=left+dx*col,y=top+dy*row;
          c.fillStyle=bed()<.5?'#6d712f':'#826040';
          c.fillRect(x+dx*.08,y+dy*.09,dx*.84,dy*.82);
          for(let k=1;k<=5;k++){
            c.fillStyle=bed()<.5?'#445526':'#5d6635';
            c.fillRect(x+dx*k*.15,y+dy*.15,dx*.085,dy*.7);
          }
          if(km>200)canopy(c,bed,x+dx*.15,y+dy*.17,km*.0035);
        }
      }else if(road){
        c.strokeStyle='#624c32';
        c.lineWidth=Math.max(1,km*.011);
        c.stroke();
        c.strokeStyle='#dbc18c';
        c.lineWidth=Math.max(.6,km*.007);
        c.stroke();
        c.strokeStyle='#937346';c.lineWidth=Math.max(.4,km*.0025);c.stroke();
        const edge=rng(mark.label);
        for (let j=1;j<pts.length;j++){
          const [x,y]=pts[j-1]!,[x1,y1]=pts[j]!;
          const len=Math.hypot(x1-x,y1-y);
          for(let m=0;m<len;m+=km*.007){
            if(edge()<.28) continue;
            const radius=km*(.0018+edge()*.003);
            const a=x+(x1-x)*m/len,b=y+(y1-y)*m/len-km*.009;
            c.fillStyle='#312d1b99';c.beginPath();c.arc(a+radius*.6,b+radius*.6,radius,0,Math.PI*2);c.fill();
            c.fillStyle=edge()>.5?'#495229':'#727542';c.beginPath();c.arc(a,b,radius,0,Math.PI*2);c.fill();
          }
        }
      } else {
        const {image,pad,width,height}=stands[index]!;
        const x=Math.min(...pts.map(p=>p[0])), y=Math.min(...pts.map(p=>p[1]));
        const dx=(Math.max(...pts.map(p=>p[0]))-x)/width;
        const dy=(Math.max(...pts.map(p=>p[1]))-y)/height;
        c.drawImage(image,x-pad*dx,y-pad*dy,(width+pad*2)*dx,(height+pad*2)*dy);
      }
      c.restore();
    }
    const wash=c.createPattern(light,'repeat')!;
    const scale=km*art.lightSpanKm/light.width;
    wash.setTransform(new DOMMatrix([scale,0,0,scale,ox,oy]).rotate(28));
    c.fillStyle=wash;
    c.fillRect(0,0,w,h);
    const b=buildings.current!.getContext('2d')!;
    b.clearRect(0,0,w,h);
    b.globalAlpha=Math.max(0,Math.min(1,(km-16)/38));
    for(const {site,image,radius} of sites){
      const [x,y]=at(site);
      // A small minimum footprint keeps isolated roofs legible on the army view.
      const r=radius*Math.hypot(km,site.kind==='village'?60:134)/1000;
      if(x+r<0 || y+r<0 || x-r>w || y-r>h)continue;
      b.drawImage(image,x-r,y-r,2*r,2*r);
    }
  },[tile,light,ox,oy,km,w,h,art,marks,stands,sites]);
  return <>
    <canvas ref={ref} width={w} height={h} aria-hidden className="absolute inset-0 mix-blend-multiply" />
    <canvas ref={buildings} width={w} height={h} aria-hidden className="absolute inset-0" />
  </>;
}
