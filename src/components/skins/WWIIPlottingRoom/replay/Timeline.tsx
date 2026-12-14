import { useMemo } from 'react';
import { timelineLabel, timelineOf, timelineTicks } from '../../../../lib/timeline';
import type { Replay } from '../../../../types/briefing';

/**
 * The replay's acts on a calendar, under the chart: a ruler in true proportion, so four days of
 * bombardment are seen to be longer than an hour's assault, and acts that ran at the same time lie
 * one above the other. Drawn only from each act's `span`; a replay whose headings give no dates to
 * lay out has no ruler. Pure presentation.
 */

interface Props {
  replay: Replay;
  /** The act being told, or -1 before the first. */
  scene: number;
  /** The shot being told, in the replay's order, or -1. */
  shot: number;
  /** What each act is called, for its bar's tooltip. */
  names: string[];
  onAct(scene: number): void;
}

const LANE_PX = 9;

export function ReplayTimeline({ replay, scene, shot, names, onAct }: Props) {
  const line = useMemo(() => timelineOf(replay), [replay]);
  const ticks = useMemo(() => (line ? timelineTicks(line.from, line.to) : []), [line]);
  if (!line) return null;
  const total = line.to - line.from;
  const pct = (t: number) => ((t - line.from) / total) * 100;
  const hours = total <= 3 * 86400;
  const now = shot >= 0 ? line.shots[shot] : undefined;
  const loose = line.bars.some((b) => b.approximate);
  return (
    <div className="flex shrink-0 items-start gap-3 border-t border-rule bg-panel px-3 pt-1.5 pb-1 font-type text-[0.66rem] leading-none text-paper-dim tabular-nums" data-timeline="" role="group" aria-label="The acts on the calendar">
      <span className="shrink-0 pt-px whitespace-nowrap">{timelineLabel(line.from, hours)}</span>
      <div className="@container min-w-0 flex-1">
        <div className="relative" style={{ height: line.lanes * LANE_PX }}>
          {/* The ruler's marks run up through the rows */}
          {ticks.map((t) => (
            <span key={t.at} className="absolute inset-y-0 w-px bg-rule" style={{ left: `${pct(t.at)}%` }} />
          ))}
          {line.bars.map((b) => {
            const current = b.scenes.includes(scene);
            const done = !current && b.scenes.every((i) => i < scene);
            return (
              <button
                key={`${b.from}|${b.to}`}
                type="button"
                onClick={() => onAct(b.scenes[0]!)}
                title={b.scenes.map((i) => names[i]).join('\n') + (b.approximate ? '\n(date or hour approximate)' : '')}
                aria-label={b.scenes.map((i) => names[i]).join('; ')}
                aria-current={current || undefined}
                className={`absolute cursor-pointer border ${current ? 'z-10 border-lamp bg-lamp' : done ? 'border-paper-dim bg-paper-dim/70 hover:bg-paper-dim' : 'border-paper-dim/70 bg-rule hover:bg-paper-dim/50'} ${b.approximate ? 'border-dashed opacity-75' : ''}`}
                style={{ left: `${pct(b.from)}%`, width: `max(5px, ${pct(b.to) - pct(b.from)}%)`, top: b.lane * LANE_PX + 1, height: LANE_PX - 2 }}
              />
            );
          })}
          {/* Where the shot being told falls, when its own day or clock says */}
          {now && <span className="pointer-events-none absolute -inset-y-0.5 z-20 w-0.5 -translate-x-1/2 bg-paper" style={{ left: `${pct((now.from + now.to) / 2)}%` }} />}
        </div>
        <div className="relative mt-0.5 hidden h-3 @min-[480px]:block">
          {ticks.map((t) =>
            pct(t.at) < 4 || pct(t.at) > 96 ? null : (
              <span key={t.at} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${pct(t.at)}%` }}>
                {t.label}
              </span>
            ),
          )}
        </div>
      </div>
      <span className="shrink-0 pt-px text-right whitespace-nowrap">
        {/* An act that runs to the end of a day ends on that day, not at the midnight after it */}
        {timelineLabel(hours ? line.to : line.to - 60, hours)}
        {loose && <span className="mt-0.5 block text-[0.56rem] opacity-80">dashed: approximate</span>}
      </span>
    </div>
  );
}
