import type { Casting, DecisionChoice, FactionBriefing, FactionRef } from '../../types/briefing';

export interface SealedOrder {
  briefing: FactionBriefing;
  casting: Casting;
  committed: DecisionChoice;
}

/** Every skin receives the same data and nothing presentation-specific. */
export interface SkinProps {
  scenarioTitle?: string;
  chapter?: {
    heading: string;
    voiceOn: boolean;
    record(choiceId: string, voiceOn: boolean): void;
  };
  briefing: FactionBriefing;
  casting: Casting;
  across?: {
    other: FactionRef;
    first?: SealedOrder;
    changeSide(first?: SealedOrder, voiceOn?: boolean): void;
    voiceOn?: boolean;
  };
  /** Leave the briefing for the scenario picker. Absent when there is nowhere to go back to. */
  onExit?: () => void;
}
