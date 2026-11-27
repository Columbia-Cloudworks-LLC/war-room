import type { DecisionChoice, FactionBriefing } from '../../../types/briefing';
import { Cite, InferenceMark, ImageCredits, LegendMark, SourceList } from './Citations';
import { GroundTruthReveal } from './GroundTruthReveal';

/** One line under the user's order: whether it is the one history (or the story, or the reading) has. */
export function verdictLine(briefing: FactionBriefing, committed: DecisionChoice): string {
  const historical = briefing.decisionGate.choices.find((c) => c.isHistorical);
  return historical?.inference
    ? committed.isHistorical
      ? 'No record of the order survives. This is the one the published reading of the evidence supports.'
      : 'No record of the order survives. The published reading of the evidence supports a different one.'
    : briefing.legend
      ? committed.isHistorical
        ? 'This is the order the story tells.'
        : 'This is not the order the story tells.'
      : committed.isHistorical
        ? 'This is the order that was given.'
        : 'This is not the order that was given.';
}

/**
 * The debrief on paper: what the sources say of the order chosen and of the one given, the plot
 * corrected, what the room could not see, the orders not given, and every source. Shown whole
 * after the order where a briefing has no replay; kept with the references where it has one.
 * `stacked`: laid out for a narrow column.
 */
export function DebriefPapers({ briefing, committed, stacked = false }: { briefing: FactionBriefing; committed: DecisionChoice; stacked?: boolean }) {
  const gate = briefing.decisionGate;
  const historical = gate.choices.find((c) => c.isHistorical);
  return (
    <>
    <p className="mt-4 max-w-[68ch] font-type leading-[1.7] text-paper">
      {committed.outcome}
      <Cite briefing={briefing} ids={committed.sourceIds} />
      <InferenceMark inference={committed.inference} className="ml-2" />
    </p>

    {briefing.notice && <p className="mt-4 max-w-[68ch] border-l-2 border-lamp pl-3 font-type text-sm leading-[1.7] text-paper">{briefing.notice}</p>}

    {briefing.legend && (
      <p className="mt-4 max-w-[68ch] font-type text-sm leading-[1.7] text-paper-dim">
        <LegendMark legend={briefing.legend} className="mr-2" />
        {briefing.legend}
      </p>
    )}

    <h3 className="mt-8 font-slab text-xl text-paper">{briefing.legend ? 'What the story tells' : 'What happened in the room'}</h3>
    <p className="mt-2 max-w-[68ch] font-type leading-[1.7] text-paper">
      {gate.historicalOutcome}
      <Cite briefing={briefing} ids={gate.sourceIds} />
      <InferenceMark inference={gate.inference} className="ml-2" />
    </p>
    {!committed.isHistorical && historical && (
      <p className="mt-3 max-w-[68ch] font-type leading-[1.7] text-paper">
        {historical.outcome}
        <Cite briefing={briefing} ids={historical.sourceIds} />
        <InferenceMark inference={historical.inference} className="ml-2" />
      </p>
    )}

    {gate.groundTruthMap && <GroundTruthReveal briefing={briefing} truth={gate.groundTruthMap} />}

    <h3 className="mt-8 font-slab text-xl text-paper">What the room could not see</h3>
    <div className="mt-3 overflow-hidden rounded-sm border border-rule">
      <div className={`hidden grid-cols-2 border-b border-rule bg-panel font-slab text-sm text-paper-dim ${stacked ? '' : 'sm:grid'}`}>
        <div className="px-4 py-2">{briefing.legend ? 'Believed before the order' : `Believed at ${briefing.setting.localTime}`}</div>
        <div className="border-l border-rule px-4 py-2">{briefing.legend ? 'As the tellings and the record have it' : 'Known afterwards'}</div>
      </div>
      {gate.groundTruth.map((t, i) => (
        <div key={i} className={`grid border-b border-rule font-type text-sm leading-relaxed last:border-b-0 ${stacked ? '' : 'sm:grid-cols-2'}`}>
          <div className="px-4 py-3 text-paper-dim">
            {stacked && <span className="block font-slab text-xs text-paper-dim/80">{briefing.legend ? 'Believed before the order' : `Believed at ${briefing.setting.localTime}`}</span>}
            {t.believed}
          </div>
          <div className={`px-4 pb-3 text-paper ${stacked ? '' : 'sm:border-l sm:border-rule sm:pt-3'}`}>
            {stacked && <span className="block font-slab text-xs text-paper-dim/80">{briefing.legend ? 'As the tellings and the record have it' : 'Known afterwards'}</span>}
            {t.actual}
            <Cite briefing={briefing} ids={t.sourceIds} />
            <InferenceMark inference={t.inference} className="ml-2" />
          </div>
        </div>
      ))}
    </div>

    <h3 className="mt-8 font-slab text-xl text-paper">The orders you did not give</h3>
    <div className="mt-3 space-y-2">
      {gate.choices
        .filter((c) => c.choiceId !== committed.choiceId)
        .map((c) => (
          <details key={c.choiceId} className="rounded-sm border border-rule bg-panel px-4 py-3">
            <summary className="cursor-pointer font-slab text-paper">
              {c.label}
              {c.isHistorical ? (c.inference ? ' (the order the published reading supports)' : briefing.legend ? ' (the order the story tells)' : ' (the historical order)') : ''}
            </summary>
            <p className="mt-2 max-w-[68ch] font-type text-sm leading-relaxed text-paper-dim">
              {c.outcome}
              <Cite briefing={briefing} ids={c.sourceIds} />
              <InferenceMark inference={c.inference} className="ml-2" />
            </p>
          </details>
        ))}
    </div>

    <h3 className="mt-8 font-slab text-xl text-paper">Sources</h3>
    <SourceList briefing={briefing} />
    <ImageCredits briefing={briefing} />

    <p className="mt-8 max-w-[68ch] font-type text-xs leading-relaxed text-paper-dim">{briefing.editorialNote}</p>
    </>
  );
}
