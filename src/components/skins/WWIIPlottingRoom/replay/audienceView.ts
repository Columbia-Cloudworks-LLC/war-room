import type { ReplayMoment } from '../../../../lib/replay';
import type { ReplayShot } from '../../../../types/briefing';

/** Apply the director's cues after simulation so later shots and seeking stay identical. */
export function audienceView(moment: ReplayMoment, cues: ReplayShot['reveals'], u: number): ReplayMoment {
  if (!cues?.length) return moment;
  const hidden = new Set(cues.flatMap(c => u < c.atFraction ? c.forces : []));
  if (!hidden.size) return moment;
  const visible = (id?: string) => !id || !hidden.has(id);
  const shown = (item: { forceId: string }) => visible(item.forceId);
  const forces = moment.forces.filter(f => shown(f.force)).map(f => {
    if (!f.amid) return f;
    const amid = f.amid.filter(shown);
    return { ...f, amid: amid.length ? amid : undefined };
  });
  return {
    ...moment, forces, byId: new Map(forces.map(f => [f.force.forceId, f])),
    active: moment.active.filter(({event: e}) => visible(e.force) && visible(e.target) && visible(e.outOf) && (!e.forces || e.forces.every(visible))),
    trails: moment.trails.filter(shown), tracks: moment.tracks.filter(shown),
    roster: moment.roster.filter(shown), camps: moment.camps.filter(shown),
    burns: moment.burns.filter(b => visible(b.force)), falls: moment.falls.filter(f => visible(f.force)),
  };
}
