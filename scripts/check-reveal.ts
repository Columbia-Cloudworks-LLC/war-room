import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { audienceView } from '../src/components/skins/WWIIPlottingRoom/replay/audienceView';
import { flattenReplay, momentAt } from '../src/lib/replay';
import { validateFactionBriefing } from '../src/lib/validateBriefing';

const result = validateFactionBriefing(JSON.parse(readFileSync('public/corpus/waterloo_1815__french.json','utf8')));
assert(result.ok);
const replay = result.briefing.replay!;
const {index,shot} = flattenReplay(replay).find(s => s.shot.events.some(e => e.formation === 'SQUARE'))!;
const forces = shot.events.find(e => e.formation === 'SQUARE')!.forces!;
const cue = {forces, atFraction: 0.4};
shot.reveals = [cue];
assert(validateFactionBriefing(result.briefing).ok);
for (const u of [1, 0.39, 0.4, 0]) {
  const full = momentAt(replay,index,u);
  const shown = audienceView(full,shot.reveals,u);
  for (const id of forces) {
    assert(full.byId.has(id));
    assert.equal(shown.byId.has(id), u >= 0.4);
    assert.equal(shown.forces.some(f => f.force.forceId === id), u >= 0.4);
  }
  if (u >= 0.4) assert.equal(shown,full);
  else assert(!shown.active.some(({event:e}) => forces.includes(e.force ?? '') || e.forces?.some(id => forces.includes(id))));
}
for (const invalid of [{forces:[],atFraction:0.5},{forces:['missing'],atFraction:0.4},{forces,atFraction:1.1},cue]) {
  shot.reveals = [cue,invalid];
  assert(!validateFactionBriefing(result.briefing).ok);
}
console.log('Replay reveal and validation checks passed.');
