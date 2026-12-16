import { useEffect, useState } from 'react';
import { loadBriefing } from '../../../lib/corpus';
import type { FactionBriefing } from '../../../types/briefing';
import type { SealedOrder, SkinProps } from '../types';
import { Cite, InferenceMark } from './Citations';
import { CommanderLikeness } from './Likeness';
import { Replay } from './replay/Replay';

function Chair({ briefing }: { briefing: FactionBriefing }) {
  const { commander, commanderTitle, flag, setting } = briefing;
  const name = commander?.name ?? commanderTitle;
  return (
    <>
      <CommanderLikeness portrait={commander?.portrait} flag={flag} name={name} />
      <h3 className="mt-3 font-slab text-2xl leading-tight">{name}</h3>
      <p className="mt-1 font-type text-sm text-paper-dim">{setting.dateLabel} · {setting.localTime}</p>
    </>
  );
}

export function Invitation({ across, order, voiceOn, reveal }: {
  across: NonNullable<SkinProps['across']>;
  order: SealedOrder;
  voiceOn: boolean;
  reveal(): void;
}) {
  const [next, setNext] = useState<FactionBriefing>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let cancelled = false;
    loadBriefing(across.other.briefingFile).then(
      (value) => { if (!cancelled) setNext(value); },
      () => { if (!cancelled) setFailed(true); },
    );
    return () => { cancelled = true; };
  }, [across.other.briefingFile, attempt]);

  return <ChairOffer next={next} faction={across.other.factionName}
    retry={failed ? () => { setFailed(false); setAttempt(attempt + 1); } : undefined}
    change={() => across.changeSide(order, voiceOn)} reveal={reveal} />;
}

export function ChairOffer({ next, faction, retry, change, reveal, journal }: {
  next?: FactionBriefing;
  faction: string;
  retry?: () => void;
  change(): void;
  reveal(): void;
  journal?: () => void;
}) {
  return (
    <section role="dialog" aria-modal="true" aria-label="Across the Lines"
      className="gate-in absolute inset-0 z-30 grid overflow-y-auto bg-ink/65 p-4">
      <div className="m-auto w-full max-w-2xl border-y border-lamp/60 bg-panel p-6 shadow-2xl sm:p-9">
        <p className="font-type text-xs uppercase tracking-widest text-lamp">Across the Lines · Order sealed</p>
        <h2 tabIndex={-1} ref={focusHeading} className="mt-3 font-slab text-3xl outline-none">Take the other chair?</h2>
        <p className="mt-3 font-type leading-relaxed text-paper-dim">Your order stands. Hear the other side and give a second order before opening the historical record.</p>
        <div className="my-6 border-y border-rule py-5" aria-live="polite">
          {next ? <Chair briefing={next} /> : retry ? (
            <button className="room-btn" onClick={retry}>Briefing unavailable · Try again</button>
          ) : <p>Loading the other briefing…</p>}
          <p className="mt-2 font-slab text-lg">{faction}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="order-btn" disabled={!next} onClick={change}>Take the other chair</button>
          <button className="room-btn" onClick={reveal}>{journal ? 'Finish with one order' : 'Reveal history'}</button>
          {journal && <button className="room-btn" onClick={journal}>Save for later</button>}
        </div>
      </div>
    </section>
  );
}

function focusHeading(el: HTMLHeadingElement | null) {
  el?.focus({ preventScroll: true });
}

export function OrderCard({ order, watch }: { order: SealedOrder; watch?: () => void }) {
  const { briefing, committed } = order;
  const gate = briefing.decisionGate;
  const historical = gate.choices.find(c => c.isHistorical);
  return (
    <article className="grid min-w-0 gap-y-0 border-t border-lamp/60 bg-panel p-5 wrap-anywhere sm:p-6 md:row-span-4 md:grid-rows-subgrid [&_.cite]:inline-block [&_span:has(>.cite)]:whitespace-normal">
      <div>
        <Chair briefing={briefing} />
        <p className="mt-2 font-type text-sm">{briefing.factionName}</p>
      </div>
      <div className="my-5 border-y border-rule py-4">
        <p className="font-type text-xs uppercase tracking-widest text-lamp">Your order</p>
        <p className="mt-1 font-slab text-xl">{committed.label}</p>
        {historical && <>
          <p className="mt-4 font-type text-xs uppercase tracking-widest text-paper-dim">{historical.inference ? 'What the evidence suggests' : 'Historical order'}</p>
          <p className="mt-1 font-slab text-lg">{committed.isHistorical ? 'You gave this order.' : historical.label}
            <Cite briefing={briefing} ids={historical.sourceIds} />
            <InferenceMark inference={historical.inference} />
          </p>
        </>}
      </div>
      {watch && <button className="order-btn justify-self-start" onClick={watch}>Watch replay</button>}
      {watch && <details className="desk-details mt-5">
        <summary>Compare reports with hindsight ({gate.groundTruth.length})</summary>
        {gate.groundTruth.map((report, i) => (
          <div key={i} className="mt-4 border-t border-rule pt-4 font-type text-sm leading-relaxed">
            <p className="text-paper-dim"><strong>Believed · </strong>{report.believed}</p>
            <p className="mt-2"><strong className="text-lamp">Known later · </strong>{report.actual}
              <Cite briefing={briefing} ids={report.sourceIds} />
              <InferenceMark inference={report.inference} />
            </p>
          </div>
        ))}
      </details>}
    </article>
  );
}

export function PairedDebrief({ first, second, restart, onExit }: {
  first: SealedOrder;
  second: SealedOrder;
  restart(): void;
  onExit?: () => void;
}) {
  const [watching, setWatching] = useState<SealedOrder>();
  if (watching?.briefing.replay) return (
    <Replay {...watching} replay={watching.briefing.replay} paired
      onReturn={() => setWatching(undefined)} onRestart={restart} onExit={onExit} />
  );
  return (
    <section role="dialog" aria-modal="true" aria-label="Across the Lines"
      className="gate-in absolute inset-0 z-30 overflow-y-auto bg-ink px-4 py-7 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <p className="font-type text-xs uppercase tracking-widest text-lamp">Across the Lines · Debrief</p>
        <h2 tabIndex={-1} ref={focusHeading} className="mt-2 font-slab text-3xl outline-none">Both orders, side by side</h2>
        <p className="mt-2 font-type text-sm text-paper-dim">Each replay follows the historical record. Open its debrief for maps, alternatives and sources.</p>
        <div className="my-6 grid gap-5 md:grid-cols-2 md:gap-y-0">
          {[first, second].map(order => <OrderCard key={order.briefing.briefingId} order={order} watch={() => setWatching(order)} />)}
        </div>
        <div className="flex gap-3">
          <button className="room-btn" onClick={restart}>Start again</button>
          {onExit && <button className="room-btn" onClick={onExit}>Scenarios</button>}
        </div>
      </div>
    </section>
  );
}
