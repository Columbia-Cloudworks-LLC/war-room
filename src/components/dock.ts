import { useSyncExternalStore } from 'react';

/**
 * Where a docked side panel sits: down the left edge on a wide screen, as a
 * sheet over the bottom on a narrow one. Shared by the scenario screen and the
 * skins, so the panel a briefing opens with stands exactly where the scenario
 * list stood, and the chart beside it does not move at the handover.
 */

/** Width of the docked panel, and how much of a narrow screen it takes from the bottom. */
export const PANEL_PX = 384;
export const SHEET_FRACTION = 0.45;

/** How much of the chart a docked panel covers: px from the left, fraction of the height from the bottom. */
export interface DockInset {
  left: number;
  bottom: number;
}

export const NO_INSET: DockInset = { left: 0, bottom: 0 };
const WIDE_INSET: DockInset = { left: PANEL_PX, bottom: 0 };
const NARROW_INSET: DockInset = { left: 0, bottom: SHEET_FRACTION };
export const dockInset = (wide: boolean): DockInset => (wide ? WIDE_INSET : NARROW_INSET);

const WIDE = '(min-width: 768px)';
export function useWide(): boolean {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(WIDE);
      query.addEventListener('change', notify);
      return () => query.removeEventListener('change', notify);
    },
    () => window.matchMedia(WIDE).matches,
  );
}
