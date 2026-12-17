import { rng } from '../seeded';
import type { GeoPoint } from '../../../../types/briefing';

type Site = GeoPoint & {
  kind: 'estate' | 'farm' | 'inn' | 'village';
  bearing?: number;
  radius?: number;
};
export type Sites = Record<string,Site>;
type Pen = CanvasRenderingContext2D;

// Illustrative footprints in local metres, with the entrance facing north.
function roof(c:Pen,x:number,y:number,w:number,h:number,angle=0,slate=false){
  c.save();
  c.translate(x,y);
  c.rotate(angle);
  c.translate(-w/2,-h/2);
  c.fillStyle='#22190ecc';
  c.fillRect(4,5,w+1,h+1);
  c.fillStyle='#312219';
  c.fillRect(-1,-1,w+2,h+5);
  c.fillStyle='#f2dfb3';
  c.fillRect(0,h,w,3);
  c.fillStyle='#38291f';
  for(let k=2;k<w-1;k+=5)c.fillRect(k,h,2,2.5);
  c.fillStyle=slate?'#343741':'#76321f';
  c.fillRect(0,0,w,h);
  c.fillStyle=slate?'#88929a':'#dc8253';
  c.fillRect(0,0,w,h*.48);
  c.fillStyle='#ffe7b4';
  c.fillRect(0,h*.46,w,.85);
  c.fillStyle='#412e23';
  c.fillRect(w-5,1,2.5,3);
  c.restore();
}

function lane(c:Pen,points:number[][],width:number){
  c.beginPath();
  for(const [x,y] of points)c.lineTo(x!,y!);
  c.lineJoin='round';
  c.strokeStyle='#52402a96';
  c.lineWidth=width+3;
  c.stroke();
  c.strokeStyle='#cfad79';
  c.lineWidth=width;
  c.stroke();
}

function courtyard(c:Pen,estate:boolean){
  lane(c,[[0,-35],[-8,-68],[-47,-95],[-115,-115]],5);
  for(let i=0;i<10;i++){
    c.fillStyle=i%2?'#535129':'#737238';
    c.beginPath();c.arc(-48-i*7,-89-i*2,4+i%3,0,Math.PI*2);c.fill();
  }
  c.fillStyle='#45291799';
  c.fillRect(-34,-31,72,74);
  c.fillStyle='#dfc18c';
  c.fillRect(-36,-35,68,70);
  c.strokeStyle='#4b3223';
  c.lineWidth=4;
  c.strokeRect(-36,-35,68,70);
  c.fillStyle='#ad8556';
  c.fillRect(-6,-38,12,65);
  c.fillRect(-30,-5,60,9);
  if(estate){
    const random=rng('cobbles');
    for(let i=0;i<270;i++){
      c.fillStyle=random()<.5?'#8b69384f':'#fff7ce69';
      c.fillRect(random()*53-28,random()*49-25,1.8,1.2);
    }
    lane(c,[[-37,30],[-65,14],[-72,-43],[-47,-95]],4);
    for(let i=0;i<10;i++){
      c.fillStyle='#403716ad';
      c.beginPath();c.arc(-79+i*.7,-48+7*i,5.8,0,Math.PI*2);c.fill();
      c.fillStyle=i%2?'#727839':'#595f29';
      c.beginPath();c.arc(-81+i*.7,-50+7*i,4.8,0,Math.PI*2);c.fill();
    }
  }
  roof(c,-34,-6,54,15,Math.PI/2);
  roof(c,-20,-34,26,13);
  roof(c,18,-34,22,12);
  roof(c,29,-11,34,12,Math.PI/2,true);
  roof(c,-20,30,30,14);
  roof(c,17,27,29,estate?20:12,0,estate);
  if(estate){
    roof(c,17,11,16,11,Math.PI/2,true);
    roof(c,27,22,11,11,0,true);
  }
  for(const x of [-9,5]){
    c.fillStyle='#3e2c20';
    c.fillRect(x,-39,4,8);
    c.fillStyle='#fff1c8';
    c.fillRect(x,-39,4,4);
  }
}

function village(c:Pen,r:number,random:()=>number){
  c.fillStyle='#69482447';
  c.beginPath(); c.ellipse(0,0,r*.72,r*.45,0,0,Math.PI*2); c.fill();
  // Build both sides of each street from the junction outwards.
  for(const a of [0,Math.PI,.45*Math.PI,-.62*Math.PI]){
    c.save(); c.rotate(a);
    const end=r*(.43+random()*.52);
    const bend=(random()-.5)*end*.25;
    lane(c,[[0,0],[end*.45,0],[end,bend]],10);
    for(const sign of [-1,1]){
      for(let x=54;x<end-16;){
        const w=13+random()*16;
        const y=sign*(16+random()*9)+bend*Math.max(0,x/end-.45)/.55;
        c.fillStyle=random()>.4?'#626338':'#aa8557';
        c.fillRect(x-w/2,y-17,w+3,35);
        roof(c,x,y,w,10+random()*5,random()*.2-.1,random()<.2);
        if(random()<.65)roof(c,x+3,y+sign*22,12,9,Math.PI/2);
        c.fillStyle='#354022';
        c.beginPath();c.arc(x-6,y+sign*34,7,0,Math.PI*2);c.fill();
        c.fillStyle='#74783b';
        c.beginPath();c.arc(x-8,y+sign*32,5,0,Math.PI*2);c.fill();
        if(random()<.46 && x<end*.78){
          lane(c,[[x+18,y],[x+38,y+sign*56],[x+24,y+sign*93]],4);
          roof(c,x+17,y+sign*59,24,12,.28);
          roof(c,x+54,y+sign*68,19,11,1.05);
        }
        x+=w+8+random()*13;
      }
    }
    c.restore();
  }
  c.fillStyle='#c5a977';c.fillRect(-41,-35,82,70);
  c.strokeStyle='#534130';c.lineWidth=3;c.strokeRect(-41,-35,82,70);
  roof(c,7,0,15,47,0,true);
  roof(c,0,0,59,20,0,true);
  roof(c,-21,0,20,21,0,true);
  c.fillStyle='#efe2bd';c.fillRect(-24,-3,6,6);
}

// Rasterize once per landscape. Mip-sized draws retain the same street plan at every zoom.
export function siteSprite(site:Site){
  const radius=site.radius ?? 140;
  const image=document.createElement('canvas');
  image.width=image.height=radius*4;
  const c=image.getContext('2d')!;
  c.scale(2,2); c.translate(radius,radius);
  c.rotate(site.bearing ?? 0);
  if(site.kind==='village')village(c,radius,rng(String(site.lat)));
  else if(site.kind==='inn'){
    lane(c,[[-64,-15],[42,-15]],8);
    roof(c,-9,0,47,15);
    roof(c,24,9,30,12,Math.PI/2);
  }else courtyard(c,site.kind==='estate');
  // Let minor tracks disappear into the field texture.
  const edge=c.createRadialGradient(0,0,radius*.64,0,0,radius);
  edge.addColorStop(0,'black'); edge.addColorStop(1,'transparent');
  c.globalCompositeOperation='destination-in';
  c.fillStyle=edge;c.fillRect(-2*radius,-2*radius,4*radius,4*radius);
  return {site,image,radius};
}
