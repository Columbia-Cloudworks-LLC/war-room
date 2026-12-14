import { useMemo, useState } from 'react';
import type { FactionBriefing, GroundTruthMap } from '../../../types/briefing';
import { Cite, InferenceMark } from './Citations';
import { TRUTH_LABEL, truthEntries, useReveal, type TruthKind } from './groundTruth';
import { TheaterMap } from './TheaterMap';

interface Props {
  briefing: FactionBriefing;
  truth: GroundTruthMap;
}

const KIND_COLOR: Record<TruthKind, string> = {
  AS_PLOTTED: 'var(--color-paper-dim)',
  MISPLACED: 'var(--color-lamp)',
  GHOST: 'var(--color-lamp)',
  DISPERSED: 'var(--color-lamp)',
  UNPLOTTED: 'var(--color-lamp)',
};

/** The briefing's own chart, redrawn with hindsight at the flick of a switch. */
export function GroundTruthReveal({ briefing, truth }: Props) {
  const [revealed, setRevealed] = useState(false);
  const t = useReveal(revealed);
  const entries = useMemo(() => truthEntries(briefing.mapFeatures, truth), [briefing.mapFeatures, truth]);

  const option = (value: boolean, text: string) => (
    <button
      type="button"
      role="radio"
      aria-checked={revealed === value}
      onClick={() => setRevealed(value)}
      className={`min-h-11 flex-1 cursor-pointer px-3 py-1.5 font-type text-sm transition-colors sm:flex-auto ${revealed === value ? 'bg-lamp text-ink' : 'text-paper-dim hover:text-paper'}`}
    >
      {text}
    </button>
  );

  return (
    <section aria-labelledby="truth-map-heading">
      <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <h3 id="truth-map-heading" tabIndex={-1} className="scroll-mt-28 font-slab text-xl text-paper">
          Compare the maps
        </h3>
        <div role="radiogroup" aria-label="Map shows" className="flex w-full overflow-hidden rounded-sm border border-rule sm:w-auto">
          {option(false, 'What we believed')}
          {option(true, briefing.legend ? 'As the story has it' : 'What happened')}
        </div>
      </div>

      <div className="mt-3 h-[min(60vh,30rem)] overflow-hidden rounded-sm border border-rule">
        <TheaterMap
          theaterId={briefing.theaterId}
          nodeId="ground-truth"
          mapState={truth.mapState}
          features={briefing.mapFeatures}
          otherSide={briefing.otherSide}
          truth={{ entries, t, revealedLabel: briefing.legend ? 'As the story has it' : undefined }}
          scrollZoom="modifier"
        />
      </div>
      <p className="mt-1.5 font-type text-xs text-paper-dim">
        {revealed ? 'Numbers match the notes below. Arrows point off the chart.' : 'Switch views to see the numbered corrections.'}
        {' '}Drag to pan. Use + and − to zoom.
      </p>

      {/* The ledger names what was never plotted, so it stays hidden until the reveal. */}
      {revealed && (
        <ol className="plot-in mt-4 grid gap-x-6 sm:grid-cols-2">
          {entries.map((e) => (
            <li key={e.n} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2 border-t border-rule py-3 font-type text-sm leading-relaxed">
              <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-lamp text-xs font-bold text-ink" aria-hidden="true">
                {e.n}
              </span>
              <div>
                <span className="text-paper">{e.feature.label}</span>
                <span className="ml-2 font-slab text-xs" style={{ color: KIND_COLOR[e.kind] }}>
                  {TRUTH_LABEL[e.kind]}
                </span>
                <p className="text-paper-dim">
                  {e.note}
                  <Cite briefing={briefing} ids={e.sourceIds} />
                  <InferenceMark inference={e.inference} className="ml-2" />
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
