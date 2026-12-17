import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { flattenReplay, momentAt, shotSeconds, travelProgress } from '../src/lib/replay';
import type { FactionBriefing } from '../src/types/briefing';
import { direction } from '../src/components/skins/WWIIPlottingRoom/replay/direction';
import { score, advanceScore, sentenceAt } from '../src/components/skins/WWIIPlottingRoom/replay/score';

import { along } from '../src/components/skins/WWIIPlottingRoom/replay/breach';
import { lag, rankOpacity, perimeter } from '../src/components/skins/WWIIPlottingRoom/replay/ranks';

const corner: [number, number][] = [[0,0],[0,3],[1,3]];
assert.deepEqual(along(corner,.5),[0,2]);
assert.deepEqual(along(corner,1),[1,3]);
assert.deepEqual(along(corner,0),[0,0]);

const style = direction.BELGIAN_BRABANT!.ranks!;
assert.equal(rankOpacity(style.detail[0],style),1);
assert.equal(rankOpacity(style.detail[1],style),0);
assert.equal(rankOpacity((style.detail[0]+style.detail[1])/2,style),.5);
for (const pace of ['MARCH','CHARGE','WITHDRAW','ROUT'] as const) {
  for (const delay of [.012,.05,.1]) {
    let previous=0;
    for (let step=0;step<=100;step++) {
      const t=step/100;
      const front=travelProgress(pace,t), rear=front-lag(t,delay,pace);
      assert.ok(rear>=previous && rear<=front, 'a trailing rank never retreats mid-advance');
      previous=rear;
    }
    assert.equal(previous,1,'the last rank must arrive by the end of the move');
  }
}

for (const [id, anchors] of Object.entries(direction.BELGIAN_BRABANT!.sentences!)) {
  const briefing: FactionBriefing = JSON.parse(readFileSync(`public/corpus/${id}.json`,'utf8'));
  const replay = briefing.replay!;
  const gate = flattenReplay(replay)[3]!.shot.events.find(e=>e.kind==='NOTE')!;
  const breach = direction.BELGIAN_BRABANT!.cues[3]!.breach!;
  assert.ok(replay.ground?.marks?.some(m=>m.label==='North gate' && m.points.some(p=>p.lat===gate.at?.lat && p.lon===gate.at?.lon)));
  assert.ok(breach.begin < anchors[3]![0]! && anchors[3]![0]! <= gate.start! && gate.start! < breach.end);
  for(const [shot,id] of [[3,'hougoumont'],[15,'baring']] as const){
    const garrison=momentAt(replay,shot,.4).byId.get(id)!;
    assert.ok(perimeter(garrison,style)?.length, id+' mans the walls');
    assert.equal(perimeter({...garrison,pace:'WITHDRAW'},style),undefined);
    const away={...garrison.pose,position:{...garrison.pose.position,lat:0}};
    assert.equal(perimeter({...garrison,pose:away},style),undefined);
  }
  for (const {index,shot} of flattenReplay(replay)) {
    const beats = score(shot,anchors[index]);
    if (anchors[index]) assert.deepEqual(beats.slice(1).map(b=>b.start),anchors[index],`${id} shot ${index}`);
    assert.deepEqual(score(shot,[2]),score(shot),'ignore stale cue data');
    const seconds = shotSeconds(shot);
    let t = 0;
    for(let i=0;i<seconds*60+beats.length+3 && t<seconds;i++)
      t = advanceScore(beats,seconds,t,1/60);
    assert.ok(t>=seconds,`silent playback stalled at ${id} ${index}`);
    for (const speed of [.65,1.45]) {
      t=0;
      for(const [i,beat] of beats.entries()){
        const duration=seconds*beat.weight/speed;
        for(let frame=1;frame<=Math.ceil(duration*60);frame++){
          const next=advanceScore(beats,seconds,t,1/60,{index:i,since:frame/60,duration});
          assert.ok(next>=t && next<=beat.end*seconds+.001,'speech boundaries must be monotone');
          t=next;
        }
      }
      for(let i=0;i<120 && t<seconds;i++)
        t=advanceScore(beats,seconds,t,1/60,{index:beats.length-1,since:0},true);
      assert.ok(t>=seconds-.001);
    }
  }
  const broken=momentAt(replay,8,.72).byId.get('derlon')!;
  assert.equal(broken.status,'ROUTED');
  assert.ok(broken.breakingFrom?.front);
  assert.equal(momentAt(replay,8,1).byId.get('derlon')!.breakingFrom,undefined);
  assert.deepEqual(momentAt(replay,8,.72).byId.get('derlon')!.breakingFrom,broken.breakingFrom);
  const shot = flattenReplay(replay)[14]!.shot;
  const beats = score(shot,anchors[14]);
  assert.equal(sentenceAt(beats,.67),1);
  const action=momentAt(replay,14,.67);
  assert.deepEqual(action.active.filter(a=>a.event.kind==='CLASH').map(a=>a.event.forces),
    [['kellermann','maitland'],['milhaud','alten']]);
  const approach=momentAt(replay,14,.43);
  for(const id of ['kellermann','milhaud']){
    assert.ok(approach.trails.some(t=>t.forceId===id && t.pace==='CHARGE' && t.p>0 && t.p<1));
    assert.equal(momentAt(replay,14,.95).byId.get(id)?.pace,'WITHDRAW');
  }
  console.log(`Passed ${id}: silent, slow and fast speech, concurrent charges, contact and withdrawal`);
}
