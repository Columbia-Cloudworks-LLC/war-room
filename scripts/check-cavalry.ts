import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { flattenReplay } from '../src/lib/replay';
import { cavalryRuns, riderPath, type Square } from '../src/components/skins/WWIIPlottingRoom/replay/cavalry';

for (const side of ['french','anglo_allied']) {
  const {replay} = JSON.parse(readFileSync(`public/corpus/waterloo_1815__${side}.json`,'utf8'));
  const shots = flattenReplay(replay);
  const {runs,times} = cavalryRuns(replay,shots);
  const first = shots.find(s => s.shot.events.some(e => e.formation === 'SQUARE'))!.index;
  const [charge,second] = runs.get('milhaud')!;
  const [wing] = runs.get('kellermann')!;
  assert(charge && second && wing);
  assert.equal(charge.start,times[first]!(0));
  assert.equal(charge.end,times[first+1]!(1));
  assert.equal(second.contact,wing.contact);
  assert.deepEqual(second.hosts.map(h => h.forceId),['alten']);
  assert.deepEqual(wing.hosts.map(h => h.forceId),['maitland']);

  for (const ride of [charge,second,wing]) {
    assert(ride.start < ride.contact && ride.contact < ride.leave && ride.leave < ride.end);
    for (const rear of [true,false]) {
      const g: Square = {x:0,y:rear ? -62 : 0,ux:1,uy:0,nx:0,ny:1,pitch:100,w:46,d:28.52,back:62,rear};
      for (let i=0;i<6;i++) {
        const path = riderPath(ride,g,[-180,600],[180,600],(i+.5)/6,i/6);
        let last = path(ride.start);
        assert.deepEqual(last,[-180,600]);
        const seen = new Set<number>();
        // Include both ranks and the adjacent files. No chord through an
        // oblong is allowed on the way in, during a turn or on the way out.
        for (let j=1;j<=5000;j++) {
          const t = ride.start+(ride.end-ride.start)*j/5000;
          const [x,y] = path(t);
          assert(Math.hypot(x-last[0],y-last[1]) < 3);
          last=[x,y];
          for (const row of [0,-62]) {
            const dx = Math.abs(x-100*Math.round(x/100));
            assert(dx > g.w/2+7 || Math.abs(y-row) > g.d/2+7);
          }
          if (t>ride.contact && t<ride.leave) seen.add((x>0?1:0)+(y>g.y?2:0));
        }
        assert.equal(seen.size,4);
        assert.deepEqual(path(ride.end),[180,600]);
        const cut = times[first]!(1);
        const here = path(cut);
        path(ride.start);
        assert.deepEqual(path(cut),here);
      }
    }
  }
}
console.log('Both Waterloo perspectives passed approach, circuit, clearance, withdrawal and seek checks.');
