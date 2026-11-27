import type { AdvisorRole, OverlayType } from '../../../types/briefing';

export const ROLE_META: Record<AdvisorRole, { label: string; color: string }> = {
  WEATHER: { label: 'Weather', color: 'var(--color-role-weather)' },
  INTEL: { label: 'Intelligence', color: 'var(--color-role-intel)' },
  LOGISTICS: { label: 'Supply', color: 'var(--color-role-logistics)' },
  OPS: { label: 'Operations', color: 'var(--color-role-ops)' },
};

export const OVERLAY_LABEL: Record<OverlayType, string> = {
  NONE: 'Base chart',
  WEATHER: 'Weather plot',
  ENEMY_DISPOSITIONS: 'Enemy dispositions',
  DECEPTION: 'Cover plan',
  SEA_LANES: 'Convoy routes',
  HARBOUR_WORKS: 'Harbour works',
  FIELD_WORKS: 'Field works',
  STATISTICS: 'Figures as tabled',
};
