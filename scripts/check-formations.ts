import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { FormationKey, FormationTrack, Replay } from '../src/types/briefing';
import { REPLAY_PACES } from '../src/types/briefing';
import { flattenReplay, momentAt, travelProgress } from '../src/lib/replay';
import { validateFactionBriefing } from '../src/lib/validateBriefing';
import { formationLayout, road } from '../src/components/skins/WWIIPlottingRoom/replay/formation';

const grid: FormationKey = { time:0, files:4, interval:1, distance:1, group:0, gap:2, stagger:false, disorder:0 };
const track: FormationTrack = {force:'milhaud',marks:12,keys:[grid,{...grid,time:.5,files:1},{...grid,time:.75,files:1},{...grid,time:1}]};
const source = JSON.parse(readFileSync('public/corpus/waterloo_1815__french.json','utf8'));
const replay:Replay = source.replay;
const {index,shot} = flattenReplay(replay).find(s=>s.shot.events.some(e=>e.formation==='SQUARE'))!;
shot.formations = [track];
assert(validateFactionBriefing(source).ok);
for (const invalid of [{...track,marks:401},{...track,force:'absent'},{...track,keys:[grid,grid]},{...track,keys:[{...grid,distance:0}]}]) {
  shot.formations=[invalid];
  assert(!validateFactionBriefing(source).ok);
}
shot.formations=[track];
assert.equal(momentAt(replay,index-1,1).byId.get(track.force)?.pose.arrangement,undefined);
assert.equal(momentAt(replay,index,.5).byId.get(track.force)?.pose.arrangement?.u,.5);
assert.equal(momentAt(replay,index+1,0).byId.get(track.force)?.pose.arrangement?.u,1);
assert.equal(momentAt(replay,index,.1).byId.get(track.force)?.pose.arrangement?.u,.1);

// At a right turn with the middle of the group exactly at the corner.
const pose = {position:{lat:0,lon:0},headingDeg:0};
const route = [{lat:-20,lon:0},pose.position,{lat:0,lon:20}];
function slots(u:number,keys=track.keys) {
  return formationLayout({...pose,route,leg:0},{track:{...track,keys},u},new Float32Array(track.marks),2,
    {at:p=>[p.lon,-p.lat],northAt:()=>0}).slots;
}
const file = slots(.5);
assert.deepEqual(Array.from(file.slice(0,2)),[11,0]);
assert.deepEqual(Array.from(file.slice(-2)),[0,11]);
assert.deepEqual(slots(0),slots(1));
assert.deepEqual(slots(.75),file);
const fixed = slots(0,[{...grid,facing:0,group:1}]);
assert.deepEqual(Array.from(fixed.slice(0,4)),[-3,-6,-1,-6]);
assert.deepEqual(Array.from(fixed.slice(-2)),[3,6]);
for (const pace of [...REPLAY_PACES, 'ROUT'] as const) {
  assert.equal(travelProgress(pace,0),0);
  assert.equal(travelProgress(pace,1),1);
  let last = 0;
  for (let i=1; i<=1000; i++) {
    const progress = travelProgress(pace,i/1000);
    assert(progress >= last && progress-last < .002, pace);
    last = progress;
  }
}
assert(travelProgress('CHARGE',.5) < travelProgress('MARCH',.5));
assert(travelProgress('ROUT',.5) > travelProgress('MARCH',.5));

const corner = road([[0,20],[0,0],[0,0],[20,0]],2,0,0,0);
assert(Math.abs(corner(0,4)[2] - Math.PI/4) < 1e-6);
for (const offset of [-4,0,4]) {
  const left = corner(offset-.0001,4), right = corner(offset+.0001,4);
  assert(left.every((v,i) => Math.abs(v-right[i]!) < .001));
}
const back = road([[0,0],[10,0],[0,0]],1,5,0,0);
assert.deepEqual(back(2,2).slice(0,2),[-2,0]);
const transition = slots(.31);
for (let i=100; i>=0; i--) assert(slots(i/100).every(Number.isFinite));
assert.deepEqual(slots(.31),transition);
console.log('Formation, pace, turn, spacing and seek checks passed.');
