import { useLayoutEffect, useRef } from 'react';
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

type PapersProps = { briefing: FactionBriefing; committed: DecisionChoice };

export function DebriefDialog({ briefing, committed, close }: PapersProps & { close(): void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const links: [string,string][] = [
    ['order', 'Order'], ['truth-map-heading','Map'],
    ['reports','Reports'], ['choices','Alternatives'], ['sources','Sources'],
  ];
  return (
    <dialog ref={dialog} onCancel={close} aria-labelledby="debrief-title"
      className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-ink text-paper">
      <header className="sticky top-0 z-50 border-b border-rule bg-panel">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-5 gap-y-1 px-4 py-2 sm:px-8">
          <h2 id="debrief-title" className="font-slab text-lg text-lamp">Debrief</h2>
          <nav aria-label="Debrief sections" className="order-last flex w-full justify-between gap-1 font-type text-xs sm:order-none sm:w-auto sm:gap-4 sm:text-sm">
            {links.map(([id,label]) => id === 'truth-map-heading' && !briefing.decisionGate.groundTruthMap ? null : (
              <button key={id} className="cursor-pointer py-2 hover:text-lamp" onClick={() => {
                const section = dialog.current?.querySelector<HTMLElement>(`#${id}`);
                section?.focus({preventScroll:true});
                section?.scrollIntoView({block:'start'});
              }}>{label}</button>
            ))}
          </nav>
          <button className="room-btn" onClick={close}>Back to replay</button>
        </div>
      </header>
      <article className="mx-auto max-w-5xl px-4 pt-6 pb-12 wrap-anywhere sm:px-8 sm:pt-9 [&_.cite]:inline-block [&_.cite]:whitespace-nowrap [&_span:has(>.cite)]:whitespace-normal">
        <p id="order" tabIndex={-1} className="scroll-mt-28 font-type text-xs text-paper-dim">{briefing.factionName} · {briefing.setting.dateLabel} · {briefing.setting.localTime}</p>
        <div className="mt-5 border-l-2 border-lamp pl-4">
          <p className="font-type text-xs tracking-widest text-lamp uppercase">Your order</p>
          <h3 className="mt-1 font-slab text-2xl leading-tight sm:text-3xl">{committed.label}</h3>
          <p className="mt-2 font-slab text-base text-paper-dim">{verdictLine(briefing, committed)}</p>
        </div>
        <DebriefPapers briefing={briefing} committed={committed} />
      </article>
    </dialog>
  );
}

export function DebriefPapers({ briefing, committed }: PapersProps) {
  const gate = briefing.decisionGate;
  const historical = gate.choices.find((c) => c.isHistorical);
  const before = briefing.legend ? 'Believed before the order' : `Believed at ${briefing.setting.localTime}`;
  const after = briefing.legend ? 'As the tellings and the record have it' : historical?.inference ? 'What the evidence suggests' : 'Known afterwards';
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

    <h3 className="mt-8 font-slab text-xl text-paper">{briefing.legend ? 'What the story tells' : historical?.inference ? 'What the evidence suggests' : 'What happened in the room'}</h3>
    {!committed.isHistorical && historical && <p className="mt-2 font-slab text-lg text-lamp">{historical.label}</p>}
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

    {briefing.replay && (
      <section className="mt-6 border-y border-rule bg-panel px-4 py-4 sm:px-6">
        <h3 className="font-type text-xs tracking-widest text-lamp uppercase">{briefing.legend ? 'How the story ends' : historical?.inference ? 'The outcome in this reading' : 'How it ended'}</h3>
        <p className="mt-1 max-w-[62ch] font-slab text-xl leading-snug text-paper">
          {briefing.replay.result.text}
          <Cite briefing={briefing} ids={briefing.replay.result.sourceIds} />
        </p>
      </section>
    )}

    {gate.groundTruthMap && <GroundTruthReveal briefing={briefing} truth={gate.groundTruthMap} />}

    <h3 id="reports" tabIndex={-1} className="mt-8 scroll-mt-28 font-slab text-xl text-paper">What the room could not see</h3>
    <div className="mt-3 overflow-hidden rounded-sm border border-rule">
      <div className="hidden grid-cols-2 border-b border-rule bg-panel font-slab text-base sm:grid">
        <div className="px-4 py-3 text-paper-dim">{before}</div>
        <div className="border-l border-rule px-4 py-3 text-lamp">{after}</div>
      </div>
      {gate.groundTruth.map((t, i) => (
        <div key={i} className="grid border-b border-rule font-type text-sm leading-relaxed last:border-b-0 sm:grid-cols-2">
          <div className="px-4 py-3 text-paper-dim">
            <span className="mb-1 block font-slab text-sm sm:hidden">{before}</span>
            {t.believed}
          </div>
          <div className="border-rule bg-panel px-4 py-3 text-paper sm:border-l">
            <span className="mb-1 block font-slab text-sm text-lamp sm:hidden">{after}</span>
            {t.actual}
            <Cite briefing={briefing} ids={t.sourceIds} />
            <InferenceMark inference={t.inference} className="ml-2" />
          </div>
        </div>
      ))}
    </div>

    <h3 id="choices" tabIndex={-1} className="mt-8 scroll-mt-28 font-slab text-xl text-paper">The orders you did not give</h3>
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

    <h3 id="sources" tabIndex={-1} className="mt-8 scroll-mt-28 font-slab text-xl text-paper">Sources</h3>
    <SourceList briefing={briefing} />
    <ImageCredits briefing={briefing} />

    <p className="mt-8 max-w-[68ch] font-type text-xs leading-relaxed text-paper-dim">{briefing.editorialNote}</p>
    </>
  );
}
