import { useMemo } from 'react';
import type { AdvisorProfile, BriefingNode, FactionBriefing, VoiceProfile } from '../../../types/briefing';
import { splitSentences } from '../../../lib/sentences';
import { Cite, INFERENCE_LABEL, InferenceMark, LegendMark } from './Citations';
import { ReplayIcon, StopIcon, VoiceIcon } from './icons';
import { Likeness } from './Likeness';
import { ROLE_META } from './roles';

interface Props {
  briefing: FactionBriefing;
  node: BriefingNode;
  advisor: AdvisorProfile | undefined;
  voice: VoiceProfile | undefined;
  heard: ReadonlySet<string>;
  speaking: boolean;
  /** The sentence being spoken or looked at, or -1. */
  sentenceIndex: number;
  /** Present when the node is staged: show what goes with a sentence. */
  onPickSentence?(index: number): void;
  voiceOn: boolean;
  narrationAvailable: boolean;
  onAnchor(nodeId: string): void;
  /** Called on hover, focus or touch-down of anything that leads to a node. */
  onPrefetch(nodeId: string): void;
  onStepBack(): void;
  onPlay(): void;
  onStop(): void;
  onToggleVoice(): void;
}

export function TranscriptPanel(p: Props) {
  const { briefing, node, advisor } = p;
  const sentences = useMemo(() => splitSentences(node.transcript), [node]);
  const inferredBy = useMemo(() => new Map((node.inferred ?? []).map((m) => [m.sentence, m.by])), [node]);
  const marks = [...new Set(inferredBy.values())].sort();
  const roleColor = ROLE_META[node.advisorRole].color;
  // A document's passage is headed by the person it records; the document, not they, is speaking.
  const recorded = advisor?.document ? node.records : undefined;
  const speakerName = recorded ? `${recorded.rank} ${recorded.name}`.trim() : advisor ? `${advisor.rank} ${advisor.name}`.trim() : ROLE_META[node.advisorRole].label;
  const parent = node.parentId ? briefing.nodes[node.parentId] : undefined;
  // Pointer-enter covers mouse and pen; pointer-down gives touch a head start
  // before the click lands; focus covers the keyboard.
  const warm = (nodeId: string) => ({
    onPointerEnter: () => p.onPrefetch(nodeId),
    onPointerDown: () => p.onPrefetch(nodeId),
    onFocus: () => p.onPrefetch(nodeId),
  });
  const surname = (role: BriefingNode['advisorRole']) => briefing.advisors.find((a) => a.role === role)?.name.split(' ').at(-1) ?? ROLE_META[role].label;

  return (
    <section className="h-full overflow-y-auto bg-panel" aria-label="Briefing transcript" key={node.nodeId}>
      <header className="flex items-center flex-row-reverse justify-end gap-3 border-b border-rule px-5 pt-4 pb-3">
        <div className="min-w-0">
          <p className="font-slab text-xl leading-tight text-paper">{speakerName}</p>
          {advisor && <p className="font-type text-sm text-paper-dim">{recorded ? recorded.post : advisor.post}</p>}
          {advisor?.document && <p className="font-type text-xs text-paper-dim">As {advisor.name.charAt(0).toLowerCase() + advisor.name.slice(1)} record{/s$/i.test(advisor.name) ? '' : 's'} it. The voice is staging, not his.</p>}
          {advisor?.speaker.assumed && <p className="font-type text-xs text-paper-dim">{briefing.legend ? 'A figure of legend: the voice and age are staging' : 'An unnamed role, not a recorded person'}</p>}
        </div>
        <Likeness portrait={recorded ? recorded.portrait : advisor?.portrait} name={speakerName} frame={roleColor} className="h-16 w-13 shrink-0" />
      </header>

      <div className="px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-lamp">
          <h2 className="min-w-0 font-type text-sm text-lamp">{node.title}</h2>
          <div className="flex shrink-0 gap-1.5">
            {p.voiceOn && p.narrationAvailable && (
              <button
                type="button"
                className="room-btn flex items-center gap-1 text-xs [&>svg]:size-4"
                aria-label={p.speaking ? 'Stop' : 'Hear again from the start'}
                title={p.speaking ? 'Stop' : 'Hear again from the start'}
                onClick={p.speaking ? p.onStop : p.onPlay}
              >
                {p.speaking ? <><StopIcon /> Stop</> : <><ReplayIcon /> Replay</>}
              </button>
            )}
            <button
              type="button"
              className="room-btn flex items-center gap-1 text-xs [&>svg]:size-4"
              aria-label={p.voiceOn ? "Mute narration" : "Listen to report"}
              aria-pressed={p.voiceOn}
              title={!p.voiceOn ? 'Voice off' : !p.narrationAvailable ? 'Voice on, but no voice is available in this browser' : `Voice on${p.voice ? ` (“${p.voice.displayName}”)` : ''}`}
              onClick={p.onToggleVoice}
            >
              <VoiceIcon on={p.voiceOn} /> {p.voiceOn ? "Mute" : "Listen"}
            </button>
          </div>
        </div>
        <p className="mt-3 max-w-[62ch] font-slab text-[1.125rem] leading-[1.55] text-paper" aria-live="off">
          {sentences.map((s) => (
            <span
              key={s.index}
              className={`${p.sentenceIndex >= 0 ? (s.index === p.sentenceIndex ? 'sentence-now' : 'sentence-wait') : ''} ${inferredBy.has(s.index) ? `sentence-inferred inference-${inferredBy.get(s.index)!.toLowerCase()}` : ''}`}
              {...(inferredBy.has(s.index) && { title: INFERENCE_LABEL[inferredBy.get(s.index)!].long })}
            >
              {s.index > 0 && s.index % 3 === 0 && <span className="block h-3" />}
              {s.text}
            </span>
          ))}
        </p>
        <div className="mt-4 flex flex-wrap items-start gap-2">
          {p.onPickSentence && (
            <details className="desk-details">
              <summary>Show on map</summary>
              {sentences.map((s) => (
                <button key={s.index} className="inquiry mt-2" aria-pressed={p.sentenceIndex === s.index}
                  onClick={() => p.onPickSentence?.(s.index)}>
                  <span className="text-lamp">{s.index + 1}</span>
                  {s.text}
                </button>
              ))}
            </details>
          )}
          <details className="desk-details">
            <summary>Sources & notes</summary>
            <p className="mt-2 font-type text-xs text-paper-dim">
                Sources
                <Cite briefing={briefing} ids={node.sourceIds} className="ml-1" />
                <InferenceMark inference={node.inference} className="ml-2" />
                <LegendMark legend={briefing.legend} className="ml-2" />
              </p>
              {marks.length > 0 && (
                <ul className="mt-2 space-y-1 font-type text-xs leading-relaxed text-paper-dim" aria-label="How inferred sentences are marked">
                  {marks.map((by) => (
                    <li key={by}>
                      <span className={`sentence-inferred inference-${by.toLowerCase()} text-paper`}>Underlined like this</span>: {INFERENCE_LABEL[by].long}
                    </li>
                  ))}
                </ul>
              )}

          </details>
        </div>
      </div>
      {node.keywordAnchors.length > 0 && (
        <details className="sticky bottom-0 max-h-[80%] overflow-y-auto border-y border-rule bg-ink px-5 pb-2 shadow-lg">
          <summary className="sticky top-0 cursor-pointer bg-ink py-2 font-slab text-lg text-paper hover:text-lamp">Ask a follow-up ({node.keywordAnchors.length})</summary>
          <ul className="mt-2 space-y-1.5">
            {node.keywordAnchors.map((a) => {
              const target = briefing.nodes[a.targetNodeId];
              if (!target) return null;
              return (
                <li key={a.anchorId}>
                  <button type="button" className="inquiry" onClick={() => p.onAnchor(a.targetNodeId)} {...warm(a.targetNodeId)}>
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: ROLE_META[a.targetAdvisorRole].color }} />
                    <span>
                      <span className="text-paper">{target.title}</span>
                      <span className="block text-xs text-paper-dim">
                        {target.records ? `${target.records.name.split(' ').at(-1)}, as recorded` : `${surname(a.targetAdvisorRole)}, ${ROLE_META[a.targetAdvisorRole].label.toLowerCase()}`}
                        {p.heard.has(a.targetNodeId) ? ' · read' : ''}
                      </span>
                    </span>
                    <span aria-hidden className="ml-auto self-center text-lamp">→</span>
                  </button>
                </li>
              );
            })}
          </ul>

        </details>
      )}
      <div className="px-5">
        {parent && (
          <button type="button" className="room-btn my-3" onClick={p.onStepBack} {...warm(parent.nodeId)}>
            ← Back to “{parent.title}”
          </button>
        )}
      </div>
    </section>
  );
}
