import { useState } from 'react';
import type { FactionBriefing, Inference, InferenceSource, SourceKind } from '../../../types/briefing';

const KIND_LABEL: Record<SourceKind, string> = {
  PRIMARY: 'primary source',
  OFFICIAL_HISTORY: 'official history',
  ACADEMIC: 'scholarly',
  INSTITUTIONAL: 'museum or archive',
  SECONDARY: 'secondary',
};

/** How each kind of inference is named wherever it is marked. */
export const INFERENCE_LABEL: Record<InferenceSource, { tag: string; long: string }> = {
  SCHOLAR: { tag: 'a scholar’s reading', long: 'A published reading by the scholars or excavators cited, not something the sources themselves say.' },
  PROJECT: { tag: 'our inference', long: 'This project’s own inference from the sourced facts cited. No source says it.' },
};

/** The tag a legendary briefing carries wherever it is introduced; its tooltip is the briefing's own sentence. Renders nothing for a briefing from the record. */
export function LegendMark({ legend, className = '' }: { legend: string | undefined; className?: string }) {
  if (!legend) return null;
  return (
    <span className={`legend-mark ${className}`} title={legend} tabIndex={0}>
      legend
      <span className="sr-only">: {legend}</span>
    </span>
  );
}

/** The tag that marks an element as inference; its tooltip carries the note. Renders nothing for a recorded fact. */
export function InferenceMark({ inference, className = '' }: { inference: Inference | undefined; className?: string }) {
  if (!inference) return null;
  return (
    <span className={`inference-mark inference-${inference.by.toLowerCase()} ${className}`} title={inference.note} tabIndex={0}>
      {INFERENCE_LABEL[inference.by].tag}
      <span className="sr-only">: {inference.note}</span>
    </span>
  );
}

/** Group citations in prose. In a dedicated Sources disclosure the list is already open. */
export function Cite({ briefing, ids, className = '', list = false }: {
  briefing: FactionBriefing;
  ids: string[];
  className?: string;
  list?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const refs = ids
    .map((id) => ({ n: briefing.sources.findIndex((s) => s.sourceId === id) + 1, source: briefing.sources.find((s) => s.sourceId === id) }))
    .filter((r): r is { n: number; source: FactionBriefing['sources'][number] } => !!r.source)
    .sort((a, b) => a.n - b.n);
  if (refs.length === 0) return null;
  const grouped = !list && refs.length > 1;
  const named = list || grouped;
  return (
    <span className={`font-type text-xs text-paper-dim ${className}`}>
      {grouped && <button type="button" className="citation-toggle" aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}>
        Sources ({refs.length}) <span aria-hidden>{expanded ? '▴' : '▾'}</span>
      </button>}
      {(!grouped || expanded) && refs.map(({ n, source }) => (
        <a
          key={source.sourceId}
          href={source.url}
          target="_blank"
          rel="noreferrer"
          className={named ? "cite cite-title" : "cite whitespace-nowrap"}
          title={`${source.title}, ${source.publisher}`}
          aria-label={`Source ${n}: ${source.title}, ${source.publisher} (opens in a new tab)`}
        >
          [{n}]{named && ` ${source.title} · ${source.publisher}`}
        </a>
      ))}
    </span>
  );
}

export function SourceList({ briefing }: { briefing: FactionBriefing }) {
  return (
    <ol className="mt-3 space-y-1.5 font-type text-sm leading-relaxed">
      {briefing.sources.map((s, i) => (
        <li key={s.sourceId} className="grid grid-cols-[2rem_minmax(0,1fr)] text-paper-dim">
          <span className="tabular-nums">[{i + 1}]</span>
          <span>
            <a href={s.url} target="_blank" rel="noreferrer" className="text-paper underline decoration-rule underline-offset-4 hover:decoration-paper-dim">
              {s.title}
            </a>
            , {s.publisher} <span className="text-xs">({KIND_LABEL[s.kind]})</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Who made the portraits and the flag: the archive's credit and licence, or,
 * for an AI-generated likeness, the tool that made it and what it was made from.
 * Renders nothing when the briefing has neither.
 */
export function ImageCredits({ briefing }: { briefing: FactionBriefing }) {
  const people = [
    ...(briefing.commander?.portrait ? [{ name: `${briefing.commander.rank} ${briefing.commander.name}`, portrait: briefing.commander.portrait }] : []),
    ...briefing.advisors.flatMap((a) => (a.portrait ? [{ name: `${a.rank} ${a.name}`, portrait: a.portrait }] : [])),
    ...Object.values(briefing.nodes).flatMap((n) => (n.records?.portrait ? [{ name: `${n.records.rank} ${n.records.name}`.trim(), portrait: n.records.portrait }] : [])),
    ...(briefing.replay?.people ?? []).flatMap((x) => (x.portrait ? [{ name: x.name, portrait: x.portrait }] : [])),
  ].filter((p, i, all) => all.findIndex((q) => q.portrait.image.file === p.portrait.image.file) === i);
  const { flag } = briefing;
  if (people.length === 0 && !flag) return null;
  const link = 'text-paper underline decoration-rule underline-offset-4 hover:decoration-paper-dim';
  return (
    <>
      <h3 className="mt-8 font-slab text-xl text-paper">Portraits and flag</h3>
      <ul className="mt-3 max-w-[68ch] space-y-1.5 font-type text-sm leading-relaxed text-paper-dim">
        {people.map(({ name, portrait: p }) => (
          <li key={name}>
            <span className="text-paper">{name}.</span>{' '}
            {p.generated ? (
              <>
                AI-generated likeness, not a portrait from life, made with {p.generated.model}. {p.generated.basis}
              </>
            ) : (
              <>
                {p.identification ? `${p.identification} ` : ''}
                {p.image.pageUrl ? (
                  <a href={p.image.pageUrl} target="_blank" rel="noreferrer" className={link}>
                    {p.image.credit}
                  </a>
                ) : (
                  p.image.credit
                )}
                , {p.dated} ({p.image.license})
              </>
            )}
            <Cite briefing={briefing} ids={p.sourceIds ?? []} className="ml-1" />
          </li>
        ))}
        {flag && (
          <li>
            <span className="text-paper">Flag.</span> {flag.name}.{' '}
            <a href={flag.image.pageUrl} target="_blank" rel="noreferrer" className={link}>
              {flag.image.credit}
            </a>{' '}
            ({flag.image.license})
            <Cite briefing={briefing} ids={flag.sourceIds ?? []} className="ml-1" />
          </li>
        )}
      </ul>
    </>
  );
}
