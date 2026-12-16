import { useEffect, useMemo, useRef, useState } from 'react';
import type { AdvisorProfile, BriefingNode, FactionBriefing, MapFeature, VoiceProfile } from '../../../types/briefing';
import { splitSentences } from '../../../lib/sentences';
import { Cite, INFERENCE_LABEL, InferenceMark, LegendMark } from './Citations';
import { ReplayIcon, StopIcon, VoiceIcon } from './icons';
import { Likeness } from './Likeness';
import { ROLE_META } from './roles';
import { formatCoord } from './projection';

interface Props {
  briefing: FactionBriefing;
  node: BriefingNode;
  advisor?: AdvisorProfile;
  voice?: VoiceProfile;
  speaking: boolean;
  sentenceIndex: number;
  onPickSentence(index: number): void;
  voiceOn: boolean;
  narrationAvailable: boolean;
  onPlay(): void;
  onStop(): void;
  onToggleVoice(): void;
  guided: boolean;
  onToggleReader(): void;
  onFollowUp(): void;
  onStepBack(): void;
  selected: MapFeature | null;
  backToMap: boolean;
  onDismiss(): void;
}

/** Summary, guided reading and map inspection share one space. The sentence
 * index also drives narration and the chart, even if the reader is folded. */
export function TranscriptPanel(p: Props) {
  const { briefing, node, advisor, guided, selected } = p;
  const sentences = useMemo(() => splitSentences(node.transcript), [node]);
  const inferred = useMemo(() => new Map(node.inferred?.map(m => [m.sentence, m.by])), [node]);
  const marks = [...new Set(inferred.values())];
  const [full, setFull] = useState(false);
  const current = Math.max(0, p.sentenceIndex);
  const line = useRef<HTMLButtonElement>(null);
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (full) line.current?.scrollIntoView({ block: 'nearest' });
    else if (page.current) page.current.scrollTop = 0;
  }, [current, full, guided, selected]);

  const recorded = advisor?.document ? node.records : undefined;
  const name = recorded ? `${recorded.rank} ${recorded.name}`.trim() :
    advisor ? `${advisor.rank} ${advisor.name}`.trim() : ROLE_META[node.advisorRole].label;
  const portrait = recorded?.portrait ?? advisor?.portrait;
  const short = recorded || advisor?.document || advisor?.speaker.assumed ? name :
    [advisor?.rank, advisor?.name.split(' ').at(-1)].filter(Boolean).join(' ') || name;
  const audio = (
    <div className="dispatch-audio">
      {p.voiceOn && p.narrationAvailable && (
        <button className="icon-btn" aria-label={p.speaking ? 'Stop narration' : 'Read from the start'}
          title={p.speaking ? 'Stop narration' : 'Read from the start'} onClick={p.speaking ? p.onStop : p.onPlay}>
          {p.speaking ? <StopIcon /> : <ReplayIcon />}
        </button>
      )}
      <button className="icon-btn" aria-label={p.voiceOn ? 'Mute narration' : 'Listen to report'} aria-pressed={p.voiceOn}
        title={!p.voiceOn ? 'Listen to report' : !p.narrationAvailable ? 'No voice available' : `Mute ${p.voice?.displayName ?? 'narration'}`}
        onClick={p.onToggleVoice}><VoiceIcon on={p.voiceOn} /></button>
    </div>
  );
  const ask = node.keywordAnchors.length > 0 && <button className="quiet-action" aria-haspopup="dialog" onClick={p.onFollowUp}>
    Follow-ups ({node.keywordAnchors.length})
  </button>;
  const tags = <>
    <LegendMark legend={briefing.legend} className="mr-2" />
    <InferenceMark inference={node.inference} className="mr-2" />
    {!guided && marks.map(by => <span key={by} className="mr-2 font-type text-xs" title={INFERENCE_LABEL[by].long}>{INFERENCE_LABEL[by].tag}</span>)}
  </>;
  const byline = <Likeness portrait={portrait} name={name} frame={ROLE_META[node.advisorRole].color} className="dispatch-face" />;

  if (selected) {
    const side = selected.allegiance === 'ENEMY' ? (briefing.otherSide ?? 'Opposing side') :
      selected.allegiance === 'FRIENDLY' ? briefing.factionName : selected.allegiance === 'NOTIONAL' ? 'Notional' : 'Map feature';
    return <section key={selected.featureId} className="dispatch feature-note" aria-label="Map detail">
      <div className="dispatch-copy">
        <div className="dispatch-by">{side} · {selected.confidence.toLowerCase()}</div>
        <h2 className="font-slab text-xl leading-tight">{selected.label}</h2>
        <LegendMark legend={briefing.legend} /><InferenceMark inference={selected.inference} />
        <details className="evidence">
          <summary>Sources ({selected.sourceIds.length})</summary>
          {selected.position && <p>{formatCoord(selected.position)}</p>}
          {selected.inference?.note}
          <Cite briefing={briefing} ids={selected.sourceIds} list />
        </details>
      </div>
      <button className="quiet-action" onClick={p.onDismiss}>← Back to {p.backToMap ? 'map' : 'report'}</button>
    </section>;
  }

  if (!guided) return (
    <section className="dispatch strip" aria-label="Report summary">
      {byline}
      <div className="dispatch-copy">
        <div className="dispatch-by">{short} · {node.title}</div>
        <p className="dispatch-caption">{tags}{node.summaryText}</p>
      </div>
      <div className="strip-actions">
        {audio}
        <button className="quiet-action reader-toggle" aria-expanded={false} onClick={p.onToggleReader}>Guided reading <span aria-hidden>›</span></button>
        {ask}
      </div>
    </section>
  );

  return (
    <section className="dispatch reader" aria-label="Briefing transcript">
      <header>
        {byline}
        <div className="min-w-0">
          <div className="dispatch-by">{short}</div>
          <h2 className="font-slab text-xl leading-tight">{node.title}</h2>
        </div>
        <button className="icon-btn" aria-label="Collapse guided reading" aria-expanded={true} title="Back to map first" onClick={p.onToggleReader}>×</button>
      </header>
      <div className="reader-page" ref={page}>
        {advisor?.document && <p className="mb-2 font-type text-xs text-paper-dim">As {advisor.name} records it. The voice is staging.</p>}
        {advisor?.speaker.assumed && <p className="mb-2 font-type text-xs text-paper-dim">{briefing.legend ? 'A figure of legend. The voice and age are staging.' : 'An unnamed role, not a recorded person.'}</p>}
        {tags}
        {full ? <div className="report-lines">
          {sentences.map(s => <button key={s.index} ref={current === s.index ? line : undefined}
            onClick={() => p.onPickSentence(s.index)} aria-pressed={current === s.index}
            className={inferred.has(s.index) ? `sentence-inferred inference-${inferred.get(s.index)!.toLowerCase()}` : ''}
            title={node.beats ? 'Show on map' : 'Select sentence'}>{s.text}</button>)}
        </div> : <p className={inferred.has(current) ? `sentence-inferred inference-${inferred.get(current)!.toLowerCase()}` : ''}>
          {sentences[current]?.text}
        </p>}
        {!full && inferred.has(current) && <p className="mt-2 font-type text-xs text-paper-dim">{INFERENCE_LABEL[inferred.get(current)!].long}</p>}
        <details className="evidence">
          <summary>Sources &amp; notes ({node.sourceIds.length})</summary>
          <p>{name} · {recorded?.post ?? advisor?.post}</p>
          <Cite briefing={briefing} ids={node.sourceIds} list />
          {node.inference && <p>{node.inference.note}</p>}
          {marks.map(by => <p key={by} className={`sentence-inferred inference-${by.toLowerCase()}`}>{INFERENCE_LABEL[by].long}</p>)}
        </details>
        {node.parentId && <button className="quiet-action" onClick={p.onStepBack}>← {briefing.nodes[node.parentId]?.title}</button>}
      </div>
      <div className="reader-foot">
        <div className="reader-row">
          <button className="icon-btn" disabled={!current} aria-label="Previous sentence" onClick={() => p.onPickSentence(current - 1)}>‹</button>
          <span className="font-type text-xs text-paper-dim tabular-nums">{current + 1} of {sentences.length}</span>
          <button className="quiet-action reader-toggle" disabled={current >= sentences.length - 1} onClick={() => p.onPickSentence(current + 1)}>Next ›</button>
          {audio}
        </div>
        <div className="reader-row">
          <button className="quiet-action" aria-expanded={full} onClick={() => setFull(!full)}>{full ? 'One sentence' : 'Full transcript'}</button>
          {ask}
        </div>
      </div>
    </section>
  );
}
