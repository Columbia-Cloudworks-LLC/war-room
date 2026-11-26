import { useCallback, useMemo, useState } from 'react';
import type { BriefingNode, DecisionChoice, FactionBriefing } from '../types/briefing';

export type PlayerPhase = 'BRIEFING' | 'GATE' | 'DEBRIEF';

export interface BriefingPlayer {
  phase: PlayerPhase;
  node: BriefingNode;
  /** Node ids in the order the user went through them (repeats allowed). */
  trail: string[];
  heard: ReadonlySet<string>;
  committed: DecisionChoice | null;
  goTo(nodeId: string): void;
  stepBack(): void;
  openGate(): void;
  closeGate(): void;
  commit(choiceId: string): void;
  restart(): void;
}

/** Skin-agnostic navigation state for one briefing. */
export function useBriefingPlayer(briefing: FactionBriefing): BriefingPlayer {
  const [trail, setTrail] = useState<string[]>([briefing.rootNodeId]);
  const [phase, setPhase] = useState<PlayerPhase>('BRIEFING');
  const [committedId, setCommittedId] = useState<string | null>(null);

  const currentId = trail.at(-1) ?? briefing.rootNodeId;
  const node = briefing.nodes[currentId] ?? briefing.nodes[briefing.rootNodeId]!;
  const heard = useMemo(() => new Set(trail), [trail]);
  const committed = briefing.decisionGate.choices.find((c) => c.choiceId === committedId) ?? null;

  const goTo = useCallback(
    (nodeId: string) => {
      if (!briefing.nodes[nodeId]) return;
      setTrail((t) => (t.at(-1) === nodeId ? t : [...t, nodeId]));
    },
    [briefing],
  );

  const stepBack = useCallback(() => {
    if (node.parentId) goTo(node.parentId);
  }, [goTo, node.parentId]);

  return {
    phase,
    node,
    trail,
    heard,
    committed,
    goTo,
    stepBack,
    openGate: () => setPhase(committedId ? 'DEBRIEF' : 'GATE'),
    closeGate: () => setPhase('BRIEFING'),
    commit: (choiceId) => {
      if (committedId) return; // an order, once given, stands
      setCommittedId(choiceId);
      setPhase('DEBRIEF');
    },
    restart: () => {
      setTrail([briefing.rootNodeId]);
      setCommittedId(null);
      setPhase('BRIEFING');
    },
  };
}
