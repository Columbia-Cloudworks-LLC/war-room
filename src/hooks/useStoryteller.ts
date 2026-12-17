import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createNarrator, splitSentences, type NarrationEngine } from '../audio/narrator';
import { storytellerFor } from '../lib/castingDirector';
import type { Casting, FactionBriefing } from '../types/briefing';

export interface Storyteller {
  /** False once an attempt to speak found no engine able to. */
  available: boolean;
  /**
   * Speaks `text`; `onEnd` is called once, when it has been said (or at once if nothing can speak).
   * `onSentence` is called as each sentence of it begins. `id` names the clip.
   */
  say(id: string, text: string, onEnd: () => void, onSentence?: (index: number, duration?: number) => void, onWord?: (index: number, fraction: number) => void): void;
  stop(): void;
}

/** The replay's narrator: one voice outside the cast, speaking whatever it is handed. Skin-agnostic. */
export function useStoryteller(briefing: FactionBriefing, casting: Casting, local?: NarrationEngine): Storyteller {
  const voice = useMemo(() => storytellerFor(briefing), [briefing]);
  const narrator = useMemo(() => createNarrator(casting, [voice], local), [casting, voice, local]);
  const [available, setAvailable] = useState(true);
  const alive = useRef(true);
  /** Each `say` and `stop` starts a new turn; a superseded turn reports nothing. */
  const turn = useRef(0);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      narrator.stop();
    };
  }, [narrator]);

  const say = useCallback(
    (id: string, text: string, onEnd: () => void, onSentence?: (index: number, duration?: number) => void, onWord?: (index: number, fraction: number) => void) => {
      const mine = ++turn.current;
      let ended = false;
      const end = () => {
        if (ended || !alive.current || mine !== turn.current) return;
        ended = true;
        onEnd();
      };
      void narrator.speak({ briefingId: briefing.briefingId, nodeId: id, role: 'NARRATOR', voice, sentences: splitSentences(text) }, { onSentence: (i,duration) => alive.current && mine === turn.current && onSentence?.(i,duration), onWord: (i,p) => { if (alive.current && mine === turn.current) onWord?.(i,p); }, onEnd: end }).then((handled) => {
        if (!alive.current || mine !== turn.current) return;
        setAvailable(handled);
        if (!handled) end();
      });
    },
    [briefing.briefingId, narrator, voice],
  );
  const stop = useCallback(() => {
    turn.current++;
    narrator.stop();
  }, [narrator]);
  return { available, say, stop };
}
