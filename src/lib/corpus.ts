import type { BattleManifest, FactionBriefing } from '../types/briefing';
import { validateFactionBriefing } from './validateBriefing';

const CORPUS_BASE = `${import.meta.env.BASE_URL}corpus/`;

async function getJson(file: string): Promise<unknown> {
  const res = await fetch(CORPUS_BASE + file);
  if (!res.ok) throw new Error(`Could not load ${file} (HTTP ${res.status}).`);
  return res.json();
}

export async function loadManifest(): Promise<BattleManifest[]> {
  return (await getJson('manifest.json')) as BattleManifest[];
}

const briefings = new Map<string, Promise<FactionBriefing>>();

/**
 * Loaded and validated once per file: the scenario screen reads a battle's
 * briefings to find their maps, and the app then opens one of them.
 */
export function loadBriefing(file: string): Promise<FactionBriefing> {
  let pending = briefings.get(file);
  if (!pending) {
    pending = fetchBriefing(file);
    briefings.set(file, pending);
    // A failure is not remembered, so a retry fetches again.
    pending.catch(() => briefings.delete(file));
  }
  return pending;
}

async function fetchBriefing(file: string): Promise<FactionBriefing> {
  const result = validateFactionBriefing(await getJson(file));
  if (!result.ok) {
    throw new Error(`${file} is not a valid briefing:\n• ${result.errors.slice(0, 8).join('\n• ')}`);
  }
  return result.briefing;
}
