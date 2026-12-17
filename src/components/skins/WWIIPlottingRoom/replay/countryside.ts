import { rng } from '../seeded';

type XY = [number, number];
type Random = () => number;
export interface Countryside {
  seed: string;
  spanKm: number;
  palette: string[];
  soil: [number,number,number];
  hedgeDensity: number;
  groveDensity: number;
}

function canvas(size: number) {
  const result = document.createElement('canvas');
  result.width = result.height = size;
  return result.getContext('2d')!;
}

// Clip a convex plot to the half-plane facing its own farm centre.
function trim(poly: XY[], dx: number, dy: number, limit: number) {
  const out: XY[] = [];
  let a = poly.at(-1)!;
  for (const b of poly) {
    const u = a[0]*dx + a[1]*dy - limit;
    const v = b[0]*dx + b[1]*dy - limit;
    if ((u < 0) !== (v < 0)) {
      const p = u/(u-v);
      out.push([a[0]+p*(b[0]-a[0]), a[1]+p*(b[1]-a[1])]);
    }
    if (v < 0) out.push(b);
    a = b;
  }
  return out;
}

export function canopy(c: CanvasRenderingContext2D, r: Random, x: number, y: number, size: number) {
  const dark = r() < .5;
  c.fillStyle = '#241f1399';
  c.beginPath();
  c.ellipse(x+size*.8,y+size*.65,size*1.5,size,.62,0,Math.PI*2);
  c.fill();
  c.fillStyle = dark ? '#3c4828' : '#535b2d';
  c.beginPath();
  c.arc(x,y,size,0,Math.PI*2);
  c.fill();
  c.fillStyle = dark ? '#717835' : '#909049';
  c.beginPath();
  c.arc(x-size*.3,y-size*.3,size*.65,0,Math.PI*2);
  c.fill();
}

// Neighbouring strips follow a shared boundary, with occasional fallow parcels.
function plant(c: CanvasRenderingContext2D, poly: XY[], art: Countryside, r: Random) {
  const path = new Path2D();
  for (const p of poly) path.lineTo(...p);
  path.closePath();
  c.save();
  c.clip(path);
  const side = Math.floor(r()*poly.length);
  const a = poly[side]!, b = poly[(side+1)%poly.length]!;
  c.translate(...a);
  c.rotate(Math.atan2(b[1]-a[1], b[0]-a[0]));
  const size = Math.max(...poly.map(p=>Math.hypot(p[0]-a[0],p[1]-a[1])))+1;
  const strip = r() < .26 ? size*2 : 34+r()*85;
  for (let y=-2;y<size;y+=strip) {
    c.fillStyle=art.palette[Math.floor(r()*art.palette.length)]!;
    c.fillRect(-size,y,size*2,strip+1);
    c.fillStyle='#51422747';
    c.fillRect(-size,y,size*2,.85);
    if (r()<.25) continue;
    c.fillStyle='#4a381524';
    const pitch=1.7+r()*2.2;
    for(let j=y+2;j<y+strip;j+=pitch) c.fillRect(-size,j,size*2,.9);
  }
  c.restore();
  c.strokeStyle='#54452250';
  c.lineWidth=.8;
  c.stroke(path);
  // Broken hedge runs, with taller trees gathered in the corners.
  for(let i=0;i<poly.length;i++){
    const [x,y]=poly[i]!, [tx,ty]=poly[(i+1)%poly.length]!;
    if (r()<art.hedgeDensity) {
      const len=Math.hypot(tx-x,ty-y);
      for(let d=0;d<len;d+=1+r()*2) {
        if(r()<.08){d+=r()*14;continue;}
        const t=d/len;
        canopy(c,r,x+(tx-x)*t+r()*2,y+(ty-y)*t+r()*2,.5+r()**3*2.9);
      }
    }
    if (r()<art.groveDensity) {
      const spread=5+28*r();
      for(let j=0;j<spread*2;j++){
        const theta=r()*Math.PI*2, dist=spread*Math.sqrt(r());
        canopy(c,r,x+Math.cos(theta)*dist,y+Math.sin(theta)*dist*.58,1.5+2.8*r());
      }
    }
  }
}

// The outer row repeats the opposite edge before interpolation. The channels
// displace field edges independently and modulate the colour of the crops.
function noise(size: number, cells: number, r: Random) {
  const grid=canvas(cells+2);
  const image=grid.createImageData(cells+2,cells+2);
  const bytes=image.data;
  for(let i=0;i<bytes.length;i+=4){
    bytes[i]=r()*255; bytes[i+1]=r()*255; bytes[i+2]=r()*255; bytes[i+3]=255;
  }
  for(let y=0;y<cells+2;y++) for(let x=0;x<cells+2;x++) {
    const src=((y%cells)*(cells+2)+x%cells)*4;
    bytes.copyWithin((y*(cells+2)+x)*4,src,src+4);
  }
  grid.putImageData(image,0,0);
  const enlarged=canvas(size);
  const pad=size/cells;
  enlarged.drawImage(grid.canvas,-pad,-pad,size+pad*2,size+pad*2);
  return enlarged.getImageData(0,0,size,size).data;
}

export function countryside(art: Countryside) {
  const size=1536, n=9, step=size/n;
  const c=canvas(size);
  const random=rng(art.seed);
  const centres=Array.from({length:n*n},()=>[.06+.88*random(),.06+.88*random()] as XY);
  function site(i:number,j:number): XY {
    const id=((j+n)%n)*n+(i+n)%n;
    const [dx,dy]=centres[id]!;
    return [(i+dx)*step,(j+dy)*step];
  }
  c.fillStyle=art.palette[0]!;
  c.fillRect(0,0,size,size);
  for(let i=-2;i<n+2;i++) for(let j=-2;j<n+2;j++) {
    const [x,y]=site(i,j);
    const left=x-2*step, top=y-2*step, right=x+2*step, bottom=y+2*step;
    let poly:XY[]=[[left,top],[right,top],[right,bottom],[left,bottom]];
    for(let k=-2;k<=2;k++) for(let l=-2;l<=2;l++){
      if(!k&&!l) continue;
      const [a,b]=site(i+k,j+l);
      const dx=a-x,dy=b-y;
      poly=trim(poly,dx,dy,((a+x)*dx+(b+y)*dy)/2);
    }
    if(poly.every(p=>p[0]<-42 || p[0]>size+42) || poly.every(p=>p[1]<-42 || p[1]>size+42)) continue;
    plant(c,poly,art,rng(`${art.seed}:${(i+n)%n}:${(j+n)%n}`));
  }

  // Bake once per landscape. No noise evaluation or vegetation layout on camera frames.
  const base=c.getImageData(0,0,size,size).data;
  const coarse=noise(size,12,random), fine=noise(size,79,random);
  const result=c.createImageData(size,size);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++){
    const i=(y*size+x)*4;
    const sx=Math.round(x+(coarse[i]!-128)*.13+(fine[i]!-128)*.017);
    const sy=Math.round(y+(coarse[i+1]!-128)*.13+(fine[i+1]!-128)*.017);
    const src=(((sy+size)%size)*size+(sx+size)%size)*4;
    const light=(coarse[i+2]!-128)*.17+(fine[i+2]!-128)*.11+(random()+random()-1)*24;
    for(let k=0;k<3;k++) result.data[i+k]=base[src+k]!*.77+art.soil[k]!*.23+light;
    result.data[i+3]=255;
  }
  c.putImageData(result,0,0);
  return c.canvas;
}

// Separate, longer wavelength wash breaks up repetition on campaign-scale shots.
export function skylight(seed:string) {
  const size=512, r=rng(seed+'-light');
  const c=canvas(size);
  const broad=noise(size,7,r), soft=noise(size,21,r), wisps=noise(size,61,r);
  const image=c.createImageData(size,size);
  for(let i=0;i<image.data.length;i+=4) {
    const v=broad[i]!*.63+soft[i]!*.27+wisps[i]!*.1;
    image.data[i]=v>128?255:25;
    image.data[i+1]=v>128?244:35;
    image.data[i+2]=v>128?173:34;
    image.data[i+3]=Math.abs(v-128)*1.02;
  }
  c.putImageData(image,0,0);
  return c.canvas;
}
