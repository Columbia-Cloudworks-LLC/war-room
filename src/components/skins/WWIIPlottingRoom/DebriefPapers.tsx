import { useLayoutEffect, useRef, useState } from 'react';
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

const sections = ['Order', 'Map', 'Reports', 'Alternatives', 'Sources'] as const;
type Section = typeof sections[number];

function SectionPicker({ briefing, current, select }: {
  briefing: FactionBriefing;
  current: Section;
  select(section: Section): void;
}) {
  return (
    <nav aria-label="Debrief sections" className="order-last flex w-full flex-wrap justify-between gap-1 font-type text-xs sm:order-none sm:w-auto sm:gap-4 sm:text-sm">
      {sections.map(label => label === 'Map' && !briefing.decisionGate.groundTruthMap ? null : (
        <button key={label} className="cursor-pointer border-b-2 border-transparent py-2 hover:text-lamp aria-pressed:border-lamp aria-pressed:text-lamp"
          aria-pressed={current === label} onClick={() => select(label)}>{label}</button>
      ))}
    </nav>
  );
}

export function DebriefDialog({ briefing, committed, close }: PapersProps & { close(): void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [section, setSection] = useState<Section>('Order');
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog ref={dialog} onCancel={close} aria-labelledby="debrief-title"
      className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-ink text-paper">
      <header className="sticky top-0 z-50 border-b border-rule bg-panel">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-5 gap-y-1 px-4 py-2 sm:px-8">
          <h2 id="debrief-title" className="font-slab text-lg text-lamp">Debrief</h2>
          <SectionPicker briefing={briefing} current={section} select={id => {
            setSection(id);
            dialog.current?.scrollTo(0, 0);
          }} />
          <button className="room-btn" onClick={close}>Back to replay</button>
        </div>
      </header>
      <article className="mx-auto max-w-5xl px-4 pt-6 pb-12 wrap-anywhere sm:px-8 sm:pt-9 [&_.cite]:inline-block [&_.cite]:whitespace-nowrap [&_span:has(>.cite)]:whitespace-normal">
        {section === 'Order' && <>
          <p id="order" tabIndex={-1} className="scroll-mt-28 font-type text-xs text-paper-dim">{briefing.factionName}, {briefing.setting.dateLabel}, {briefing.setting.localTime}</p>
          <div className="mt-5 border-l-2 border-lamp pl-4">
            <p className="font-slab text-base text-lamp">Your order</p>
            <h3 className="mt-1 font-slab text-2xl leading-tight sm:text-3xl">{committed.label}</h3>
            <p className="mt-2 font-slab text-base text-paper-dim">{verdictLine(briefing, committed)}</p>
          </div>
        </>}
        <SectionContent briefing={briefing} committed={committed} section={section} />
      </article>
    </dialog>
  );
}

/** The same sections are available for an order without a replay. */
export function DebriefPapers(props: PapersProps) {
  const [section, setSection] = useState<Section>('Order');
  return (
    <>
      <SectionPicker briefing={props.briefing} current={section} select={setSection} />
      <SectionContent {...props} section={section} />
    </>
  );
}

function SectionContent({ briefing, committed, section }: PapersProps & { section: Section }) {
  const gate = briefing.decisionGate;
  const historical = gate.choices.find((c) => c.isHistorical);
  const before = briefing.legend ? 'Believed before the order' : `Believed at ${briefing.setting.localTime}`;
  const after = briefing.legend ? 'As the tellings and the record have it' : historical?.inference ? 'What the evidence suggests' : 'Known afterwards';
  if (section === 'Map') return gate.groundTruthMap && <GroundTruthReveal briefing={briefing} truth={gate.groundTruthMap} />;

  if (section === 'Reports') return <>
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
  </>;

  if (section === 'Alternatives') return <>
    <h3 id="choices" tabIndex={-1} className="mt-8 scroll-mt-28 font-slab text-xl text-paper">The orders you did not give</h3>
    <div className="mt-3 divide-y divide-rule border-y border-rule">
      {gate.choices
        .filter((c) => c.choiceId !== committed.choiceId)
        .map((c) => (
          <details key={c.choiceId} className="py-3">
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
  </>;

  if (section === 'Sources') return <>
    <h3 id="sources" tabIndex={-1} className="mt-8 scroll-mt-28 font-slab text-xl text-paper">Sources</h3>
    <SourceList briefing={briefing} />
    <ImageCredits briefing={briefing} />

    <p className="mt-8 max-w-[68ch] font-type text-xs leading-relaxed text-paper-dim">{briefing.editorialNote}</p>
  </>;

  return <>
    {briefing.notice && <p className="mt-4 max-w-[68ch] border-l-2 border-lamp pl-3 font-type text-sm leading-[1.7] text-paper">{briefing.notice}</p>}

    {briefing.legend && (
      <p className="mt-4 max-w-[68ch] font-type text-sm leading-[1.7] text-paper-dim">
        <LegendMark legend={briefing.legend} className="mr-2" />
        {briefing.legend}
      </p>
    )}
    {briefing.replay && (
      <section className="mt-6 border-t border-rule pt-4">
        <h3 className="font-slab text-base text-lamp">{briefing.legend ? 'How the story ends' : historical?.inference ? 'The outcome in this reading' : 'How it ended'}</h3>
        <p className="mt-1 max-w-[62ch] font-slab text-xl leading-snug text-paper">
          {briefing.replay.result.text}
          <Cite briefing={briefing} ids={briefing.replay.result.sourceIds} />
        </p>
      </section>
    )}
    <details className="mt-6 border-t border-rule pt-4" open={!briefing.replay}>
      <summary className="cursor-pointer font-slab text-xl text-paper">Consequences of your order</summary>
      <p className="mt-4 max-w-[68ch] font-type leading-[1.7] text-paper">
        {committed.outcome}
        <Cite briefing={briefing} ids={committed.sourceIds} />
        <InferenceMark inference={committed.inference} className="ml-2" />
      </p>
    </details>
    <details className="mt-6 border-t border-rule pt-4">
      <summary className="cursor-pointer font-slab text-xl text-paper">{briefing.legend ? 'What the story tells' : historical?.inference ? 'What the evidence suggests' : 'What happened in the room'}</summary>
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
    </details>
  </>;
}
