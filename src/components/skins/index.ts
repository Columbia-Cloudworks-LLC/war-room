import type { ComponentType } from 'react';
import type { SkinProps } from './types';
import { WWIIPlottingRoom } from './WWIIPlottingRoom';

/** Keyed by FactionBriefing.eraSkinId. Register new eras here. */
export const SKINS: Record<string, ComponentType<SkinProps>> = {
  'wwii-plotting-room': WWIIPlottingRoom,
};

export const DEFAULT_SKIN_ID = 'wwii-plotting-room';
export type { SkinProps };
