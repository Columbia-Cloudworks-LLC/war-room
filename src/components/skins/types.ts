import type { Casting, FactionBriefing } from '../../types/briefing';

/** Every skin receives the same data and nothing presentation-specific. */
export interface SkinProps {
  briefing: FactionBriefing;
  casting: Casting;
  /** Leave the briefing for the scenario picker. Absent when there is nowhere to go back to. */
  onExit?: () => void;
}
