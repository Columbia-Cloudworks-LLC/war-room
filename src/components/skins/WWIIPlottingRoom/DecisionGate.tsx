import { useState } from 'react';
import type { DecisionChoice, DecisionGate as Gate, FactionBriefing } from '../../../types/briefing';
import { DebriefPapers, verdictLine } from './DebriefPapers';

interface Props {
  briefing: FactionBriefing;
  gate: Gate;
  committed: DecisionChoice | null;
  heardCount: number;
  totalCount: number;
  onCommit(choiceId: string): void;
  onReturn(): void;
  onRestart(): void;
}

export function DecisionGate({ briefing, gate, committed, heardCount, totalCount, onCommit, onReturn, onRestart }: Props) {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div className="gate-in absolute inset-0 z-20 overflow-y-auto bg-ink/92 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Decision">
      <div className="mx-auto max-w-3xl px-5 py-10">
        <p className="font-type text-sm text-paper-dim">
          {briefing.commanderTitle} · {briefing.setting.dateLabel}, {briefing.setting.localTime}
        </p>

        {!committed ? (
          <>
            <h2 className="mt-2 font-slab text-3xl leading-tight text-paper">{gate.prompt}</h2>
            {heardCount < totalCount && (
              <p className="mt-3 font-type text-sm text-lamp">
                You have heard {heardCount} of {totalCount} reports. You may decide now, or return to the room.
              </p>
            )}
            <div className="mt-6 space-y-3" role="radiogroup" aria-label="Your order">
              {gate.choices.map((c) => (
                <button
                  key={c.choiceId}
                  type="button"
                  role="radio"
                  aria-checked={picked === c.choiceId}
                  onClick={() => setPicked(c.choiceId)}
                  className={`block w-full rounded-sm border px-4 py-3.5 text-left transition-colors ${
                    picked === c.choiceId ? 'border-lamp bg-lamp/10' : 'border-rule bg-panel hover:border-paper-dim'
                  }`}
                >
                  <span className="block font-slab text-lg text-paper">{c.label}</span>
                  <span className="mt-1 block font-type text-sm leading-relaxed text-paper-dim">{c.rationale}</span>
                </button>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" className="order-btn" disabled={!picked} onClick={() => picked && onCommit(picked)}>
                Give the order
              </button>
              <button type="button" className="room-btn" onClick={onReturn}>
                Return to the room
              </button>
              <span className="font-type text-xs text-paper-dim">An order cannot be recalled.</span>
            </div>
          </>
        ) : (
          <>
            <h2 className="mt-2 font-slab text-3xl leading-tight text-paper">{committed.label}</h2>
            <p className="mt-2 font-slab text-base" style={{ color: committed.isHistorical ? 'var(--color-friendly)' : 'var(--color-lamp)' }}>
              {verdictLine(briefing, committed)}
            </p>
            <DebriefPapers briefing={briefing} committed={committed} />
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className="room-btn" onClick={onReturn}>
                Return to the room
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
