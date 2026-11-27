import { useMemo } from 'react';
import type { AdvisorProfile, BriefingNode, FactionBriefing, VoiceProfile } from '../../../types/briefing';
import { segmentTranscript } from '../../../lib/transcript';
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
  const sentences = useMemo(() => segmentTranscript(node.transcript, node.keywordAnchors), [node]);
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
    <section className="flex h-full min-h-0 min-w-0 flex-col bg-panel" aria-label="Briefing transcript">
      <header className="flex items-center justify-end gap-3 border-b border-rule px-5 pt-4 pb-3">
        <div className="min-w-0 text-right">
          <p className="font-slab text-xl leading-tight text-paper">{speakerName}</p>
          {advisor && <p className="font-type text-sm text-paper-dim">{recorded ? recorded.post : advisor.post}</p>}
          {advisor?.document && <p className="font-type text-xs text-paper-dim">As {advisor.name.charAt(0).toLowerCase() + advisor.name.slice(1)} record{/s$/i.test(advisor.name) ? '' : 's'} it. The voice is staging, not his.</p>}
          {advisor?.speaker.assumed && <p className="font-type text-xs text-paper-dim">{briefing.legend ? 'A figure of legend: the voice and age are staging' : 'An unnamed role, not a recorded person'}</p>}
        </div>
        <Likeness portrait={recorded ? recorded.portrait : advisor?.portrait} name={speakerName} frame={roleColor} className="h-20 w-16 shrink-0" />
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4" key={node.nodeId}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="min-w-0 font-slab text-lg text-paper">{node.title}</h2>
          <div className="flex shrink-0 gap-1.5">
            {p.voiceOn && p.narrationAvailable && (
              <button
                type="button"
                className="icon-btn h-7 w-7"
                aria-label={p.speaking ? 'Stop' : 'Hear again from the start'}
                title={p.speaking ? 'Stop' : 'Hear again from the start'}
                onClick={p.speaking ? p.onStop : p.onPlay}
              >
                {p.speaking ? <StopIcon /> : <ReplayIcon />}
              </button>
            )}
            <button
              type="button"
              className="icon-btn h-7 w-7"
              aria-label="Read reports aloud"
              aria-pressed={p.voiceOn}
              title={!p.voiceOn ? 'Voice off' : !p.narrationAvailable ? 'Voice on, but no voice is available in this browser' : `Voice on${p.voice ? ` (“${p.voice.displayName}”)` : ''}`}
              onClick={p.onToggleVoice}
            >
              <VoiceIcon on={p.voiceOn} />
            </button>
          </div>
        </div>
        <p className="mt-3 max-w-[62ch] font-type text-[1.02rem] leading-[1.7] text-paper" aria-live="off">
          {sentences.map((s) => (
            <span
              key={s.index}
              className={`${p.sentenceIndex >= 0 ? (s.index === p.sentenceIndex ? 'sentence-now' : 'sentence-wait') : ''} ${p.onPickSentence ? 'sentence-pick' : ''} ${inferredBy.has(s.index) ? `sentence-inferred inference-${inferredBy.get(s.index)!.toLowerCase()}` : ''}`}
              {...(inferredBy.has(s.index) && { title: INFERENCE_LABEL[inferredBy.get(s.index)!].long })}
              {...(p.onPickSentence && {
                role: 'button',
                tabIndex: 0,
                'aria-pressed': s.index === p.sentenceIndex,
                onClick: () => p.onPickSentence!(s.index),
                onKeyDown: (e: React.KeyboardEvent) => {
                  if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    p.onPickSentence!(s.index);
                  }
                },
              })}
            >
              {s.parts.map((part, i) =>
                part.anchor ? (
                  <a
                    key={i}
                    href={`#${part.anchor.targetNodeId}`}
                    className="anchor"
                    {...warm(part.anchor.targetNodeId)}
                    style={{ '--anchor': ROLE_META[part.anchor.targetAdvisorRole].color } as React.CSSProperties}
                    title={`Ask ${surname(part.anchor.targetAdvisorRole)}: ${briefing.nodes[part.anchor.targetNodeId]?.title ?? ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      p.onAnchor(part.anchor!.targetNodeId);
                    }}
                  >
                    {part.text}
                  </a>
                ) : (
                  part.text
                ),
              )}
            </span>
          ))}
        </p>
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

        <h3 className="mt-6 font-slab text-sm text-paper-dim">Ask about</h3>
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
                      {p.heard.has(a.targetNodeId) ? ' · heard' : ''}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {parent && (
          <button type="button" className="room-btn mt-5" onClick={p.onStepBack} {...warm(parent.nodeId)}>
            Back to “{parent.title}”
          </button>
        )}
      </div>
    </section>
  );
}
