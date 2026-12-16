import { useState } from 'react';
import type { DecisionChoice, DecisionGate as Gate, FactionBriefing } from '../../../types/briefing';
import { DebriefPapers, verdictLine } from './DebriefPapers';

interface Props {
  paired: boolean;
  chapter?: string;
  briefing: FactionBriefing;
  gate: Gate;
  committed: DecisionChoice | null;
  inspecting: boolean;
  onInspect(value: boolean): void;
  heardCount: number;
  totalCount: number;
  onCommit(choiceId: string): void;
  onReturn(): void;
  onRestart(): void;
}

export function DecisionGate({ briefing, gate, committed, inspecting, onInspect, heardCount, totalCount, onCommit, onReturn, onRestart, paired, chapter }: Props) {
  const [picked, setPicked] = useState<string | null>(null);

  if (inspecting) return (
    <button type="button" autoFocus className="order-btn absolute bottom-3 right-3 z-30" onClick={() => onInspect(false)}>Return to orders</button>
  );

  return (
    <div className="gate-in absolute inset-0 z-20 overflow-y-auto bg-ink/35" role="dialog" aria-modal="true" aria-label="Decision">
      <div className="relative mx-auto my-6 max-w-3xl lg:mr-5 lg:max-w-[48vw] lg:my-3 lg:py-5 lg:px-6 border-y border-lamp/50 bg-panel px-5 py-7 shadow-2xl sm:px-10">
        <p className="font-type text-sm text-paper-dim">
          {briefing.commanderTitle} · {briefing.setting.dateLabel}, {briefing.setting.localTime}
        </p>

        {!committed ? (
          <>
            <h2 className="mt-2 font-slab text-2xl leading-tight text-paper">{gate.prompt}</h2>
            {heardCount < totalCount && (
              <p className="mt-3 font-type text-sm text-lamp">
                {heardCount} of {totalCount} reports read. You can still return to the briefing.
              </p>
            )}
            <div className="mt-4 space-y-2" role="radiogroup" aria-label="Your order">
              {gate.choices.map((c) => (
                <button
                  key={c.choiceId}
                  type="button"
                  role="radio"
                  aria-checked={picked === c.choiceId}
                  onClick={() => setPicked(c.choiceId)}
                  className={`block w-full cursor-pointer rounded-sm border px-4 py-3.5 text-left transition-colors ${
                    picked === c.choiceId ? 'border-lamp bg-lamp/10' : 'border-rule bg-panel hover:border-paper-dim'
                  }`}
                >
                  <span className="block font-slab text-lg text-paper"><span className="mr-3 text-lamp">{picked === c.choiceId ? "◉" : "○"}</span>{c.label}</span>
                  <span className="mt-1 block font-type text-sm leading-relaxed text-paper-dim">{c.rationale}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button type="button" className="order-btn" disabled={!picked} onClick={() => picked && onCommit(picked)}>
                Confirm order
              </button>
              <button type="button" className="room-btn" onClick={() => onInspect(true)}>Inspect map</button>
              <button type="button" className="room-btn" onClick={onReturn}>
                ← Back to briefing
              </button>
              <span className="font-type text-xs text-paper-dim">
                {chapter ? `${chapter} · Your order will be recorded in the expedition journal.`
                  : paired ? 'Final choice. Your order will be sealed.'
                  : briefing.replay ? 'Final choice. The replay shows what happened in history.'
                  : 'Final choice. The debrief follows.'}
              </span>
            </div>
          </>
        ) : (
          <>
            <h2 className="mt-2 font-slab text-2xl leading-tight text-paper">{committed.label}</h2>
            <p className="mt-2 font-slab text-base" style={{ color: committed.isHistorical ? 'var(--color-friendly)' : 'var(--color-lamp)' }}>
              {verdictLine(briefing, committed)}
            </p>
            <DebriefPapers briefing={briefing} committed={committed} />
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className="room-btn" onClick={onReturn}>
                ← Back to briefing
              </button>
              <button type="button" className="room-btn" onClick={onRestart}>
                Start again
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
