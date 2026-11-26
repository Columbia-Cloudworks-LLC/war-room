import { splitSentences } from './sentences';
import type { KeywordAnchor } from '../types/briefing';

export interface TranscriptPart {
  text: string;
  anchor?: KeywordAnchor;
}
export interface TranscriptSentence {
  index: number;
  parts: TranscriptPart[];
}

/**
 * Splits a transcript into sentences (the unit narration syncs to) and, within
 * each, into plain text and keyword-anchor runs. Each anchor claims the first
 * occurrence of its trigger term that no earlier anchor has taken.
 */
export function segmentTranscript(transcript: string, anchors: KeywordAnchor[]): TranscriptSentence[] {
  const spans: { start: number; end: number; anchor: KeywordAnchor }[] = [];
  for (const anchor of anchors) {
    let from = 0;
    for (;;) {
      const start = transcript.indexOf(anchor.triggerTerm, from);
      if (start < 0) break;
      const end = start + anchor.triggerTerm.length;
      if (spans.every((s) => end <= s.start || start >= s.end)) {
        spans.push({ start, end, anchor });
        break;
      }
      from = start + 1;
    }
  }
  spans.sort((a, b) => a.start - b.start);

  return splitSentences(transcript).map((s) => {
    const parts: TranscriptPart[] = [];
    let cursor = s.start;
    for (const span of spans) {
      const a = Math.max(span.start, s.start);
      const b = Math.min(span.end, s.end);
      if (a >= b) continue;
      if (a > cursor) parts.push({ text: transcript.slice(cursor, a) });
      parts.push({ text: transcript.slice(a, b), anchor: span.anchor });
      cursor = b;
    }
    if (cursor < s.end) parts.push({ text: transcript.slice(cursor, s.end) });
    return { index: s.index, parts };
  });
}
