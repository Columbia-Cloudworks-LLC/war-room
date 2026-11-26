import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createNarrator, splitSentences } from '../audio/narrator';
import type { BriefingNode, Casting } from '../types/briefing';

export interface NarrationState {
  speaking: boolean;
  /** Index of the sentence being spoken, or -1. */
  sentenceIndex: number;
  /** False when no engine could speak (no voices, clip missing, etc.). */
  available: boolean;
  play(node: BriefingNode): void;
  /** Warm up a node's audio ahead of a likely click. Safe to call often. */
  prefetch(node: BriefingNode): void;
  stop(): void;
}

export function useNarration(briefingId: string, casting: Casting): NarrationState {
  const narrator = useMemo(() => createNarrator(casting), [casting]);
  const [speaking, setSpeaking] = useState(false);
  const [sentenceIndex, setSentenceIndex] = useState(-1);
  const [available, setAvailable] = useState(true);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      narrator.stop();
    };
  }, [narrator]);

  const stop = useCallback(() => {
    narrator.stop();
    setSpeaking(false);
    setSentenceIndex(-1);
  }, [narrator]);

  const play = useCallback(
    (node: BriefingNode) => {
      const voice = casting[node.advisorRole];
      if (!voice) return;
      setSentenceIndex(-1);
      setSpeaking(true);
      void narrator
        .speak(
          { briefingId, nodeId: node.nodeId, role: node.advisorRole, voice, sentences: splitSentences(node.transcript) },
          {
            onSentence: (i) => alive.current && setSentenceIndex(i),
            onEnd: () => {
              if (!alive.current) return;
              setSpeaking(false);
              setSentenceIndex(-1);
            },
          },
        )
        .then((handled) => {
          if (!alive.current) return;
          if (!handled) setSpeaking(false);
          setAvailable(handled);
        });
    },
    [briefingId, casting, narrator],
  );

  const prefetch = useCallback(
    (node: BriefingNode) => {
      const voice = casting[node.advisorRole];
      if (!voice) return;
      narrator.prefetch({ briefingId, nodeId: node.nodeId, role: node.advisorRole, voice, sentences: splitSentences(node.transcript) });
    },
    [briefingId, casting, narrator],
  );

  return { speaking, sentenceIndex, available, play, prefetch, stop };
}
