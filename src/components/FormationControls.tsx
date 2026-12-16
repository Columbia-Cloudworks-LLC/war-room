import { useState } from 'react';
import type { FormationKey, FormationTrack, ReplayForce, ReplayShot } from '../types/briefing';
import { eventSpan } from '../lib/replay';

const grid: FormationKey = {time:0,files:12,interval:1.3,distance:1.45,group:0,gap:2,disorder:0,stagger:false};
const column = {...grid,files:3,interval:1.1,distance:1.4,group:6};
const presets = {
  Block:grid,
  Line:{...grid,files:24},
  Column:column,
  'Single file':{...column,files:1,group:0},
  Crowd:{...grid,files:9,interval:1.15,distance:1.1,disorder:.85,stagger:true},
  Staggered:{...grid,files:8,interval:1.8,stagger:true},
};

interface Props {
  force: ReplayForce;
  shot: ReplayShot;
  u: number;
  seek: (u:number)=>void;
  update: (fields:Partial<ReplayShot>)=>void;
  inherited?: FormationTrack;
}

export function FormationControls({force,shot,u,seek,update,inherited}:Props) {
  const [roadFiles,setRoadFiles] = useState(3);
  const id = force.forceId;
  const tracks = shot.formations ?? [];
  const track = tracks.find(t => t.force===id);
  const move = shot.events.find(e => e.force===id && e.kind==='MOVE');
  const active = track?.keys.filter(k => k.time<=u).at(-1);
  const marks = track?.marks ?? inherited?.marks ?? 72;
  const at = (time:number) => Math.round(time*1000)/1000;
  function write(keys:FormationKey[], count=marks) {
    const rest = tracks.filter(t => t.force!==id);
    if (keys.length) rest.push({force:id,marks:count,keys:keys.map(k => ({...k,files:Math.min(k.files,count)}))});
    update({formations:rest.length ? rest : undefined});
  }
  function edit(fields:Partial<FormationKey>) {
    if (track && active) write(track.keys.map(k => k===active ? {...k,...fields} : k));
  }
  function road() {
    const [start,end] = move ? eventSpan(move) : [0,1];
    const time = (p:number) => at(start+(end-start)*p);
    const field = {...(track?.keys[0] ?? inherited?.keys.at(-1) ?? grid),time:0};
    const roadKey = {...column,files:roadFiles};
    write([field,{...field,time:time(.13)},{...roadKey,time:time(.35)},{...roadKey,time:time(.72)},{...field,time:time(.96)}]);
    seek(time(.52));
  }
  function range(label:string,value:number,max:number,set:(v:number)=>void,min=0,step=1) {
    return <label className="adjust">{label}
      <input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={e => set(+e.target.value)}/>
      <output>{value}</output>
    </label>;
  }
  const keys = track?.keys ?? [];
  const idx = active ? keys.indexOf(active) : -1;
  const time = at(u);
  const conflict = shot.events.some(e => e.kind==='FORM' && (e.force===id || e.forces?.includes(id)));
  return <section className="drill">
    <h2>Formation for {force.label}</h2>
    <div className="bar">
      <select aria-label="Road width" value={roadFiles} onChange={e=>setRoadFiles(+e.target.value)}>
        {[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n===1 ? 'Single file' : n+' abreast'}</option>)}
      </select>
      <button className="primary" disabled={!!move && eventSpan(move)[1]-eventSpan(move)[0]<.02} onClick={road}>Field → road → field</button>
    </div>
    {conflict && <p role="alert">A FORM event replaces these orders when it starts.</p>}
    {!move && <p>Changes in place. Use Move to… to march along a route.</p>}
    {track && active && <>
      <div className="bar">
        {keys.map((k,i) => <button key={i} aria-pressed={k===active} onClick={() => seek(k.time)}>{+(k.time*100).toFixed(1)}%</button>)}
        <button disabled={!time || keys.some(k => k.time===time)} onClick={() => {
          write([...keys,{...active,time}].sort((a,b)=>a.time-b.time)); seek(time);
        }}>+ Here</button>
        <button onClick={() => write([])}>Clear orders</button>
      </div>
      <p>Editing the {+(active.time*100).toFixed(1)}% key, {Math.ceil(marks/active.files)} {marks===active.files ? 'rank' : 'ranks'} × {active.files} {active.files===1 ? 'file' : 'files'}{marks%active.files ? ' (partial last rank)' : ''}</p>
      {idx>0 && <div className="bar">
        {range('Time %',+(active.time*100).toFixed(1),keys[idx+1] ? at(keys[idx+1]!.time-.001)*100 : 100,v=>{
          const t = at(v/100);
          edit({time:t}); seek(t);
        },at(keys[idx-1]!.time+.001)*100,.1)}
        <button onClick={() => write(keys.filter(k=>k!==active))}>Delete key</button>
      </div>}
    </>}
    <div className="bar">
      {Object.entries(presets).map(([label,p]) => <button key={label} onClick={() => {
        if (active) { edit({...p,time:active.time,facing:active.facing}); seek(active.time); }
        else write([p]);
      }}>{label}</button>)}
    </div>
    {!track && inherited && <button onClick={() => write([{...inherited.keys.at(-1)!,time:0}])}>Continue previous layout</button>}
    {track && active && <>
      {range('Marks',marks,400,n=>write(keys,n),1)}
      {range('Files',active.files,marks,n=>edit({files:n}),1)}
      {range('File spacing',active.interval,4,n=>edit({interval:n}),.5,.05)}
      {range('Rank spacing',active.distance,4,n=>edit({distance:n}),.5,.05)}
      {range('Break every',active.group,Math.max(active.group,Math.ceil(marks/active.files)),n=>edit({group:n}))}
      {!!active.group && range('Extra gap',active.gap,10,n=>edit({gap:n}),0,.25)}
      {range('Disorder',active.disorder,1,n=>edit({disorder:n}),0,.05)}
      <div className="bar">
        <label><input type="checkbox" checked={active.stagger} onChange={e=>edit({stagger:e.target.checked})}/> Stagger</label>
        <label><input type="checkbox" checked={active.facing===undefined} onChange={e=>edit({facing:e.target.checked ? undefined : 0})}/> Follow route</label>
      </div>
      {active.facing!==undefined && range('Facing °',active.facing,360,n=>edit({facing:n}))}
      <p>Marks represent the whole group before losses. Spacing uses multiples of the normal interval. Breaks count ranks. The final layout holds until replaced.</p>
    </>}
  </section>;
}
