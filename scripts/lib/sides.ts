/**
 * The belligerents on each scenario card (`BattleManifest.sides`), derived
 * from two places: each briefing's own `flag`, and research/opponents.json for
 * sides that have no briefing. `npm run make:sides` writes the result into
 * manifest.json; `npm run validate:corpus` fails when the manifest is stale.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { BattleManifest, BattleSide, FactionBriefing, FactionFlag } from '../../src/types/briefing';
import { isObj, isStr } from '../../src/lib/guards';

const ROOT = resolve(import.meta.dirname, '../..');
const CORPUS_DIR = resolve(ROOT, 'public/corpus');
export const MANIFEST_PATH = resolve(CORPUS_DIR, 'manifest.json');
const OPPONENTS_PATH = resolve(ROOT, 'research/opponents.json');

type Flag = BattleSide['flag'];

const briefingFlags = new Map<string, Flag | null>();
/** A briefing's flag without its citations, or null when it has none (or no such briefing). */
function flagOf(briefingFile: string): Flag | null {
  let flag = briefingFlags.get(briefingFile);
  if (flag === undefined) {
    const path = resolve(CORPUS_DIR, briefingFile);
    const found: FactionFlag | undefined = existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as FactionBriefing).flag : undefined;
    flag = found ? { name: found.name, image: found.image } : null;
    briefingFlags.set(briefingFile, flag);
  }
  return flag;
}

function inlineFlag(v: unknown): Flag | null {
  if (!isObj(v) || !isStr(v.name) || !isObj(v.image)) return null;
  const { file, width, height, credit, license, pageUrl } = v.image;
  if (!isStr(file) || typeof width !== 'number' || typeof height !== 'number' || !isStr(credit) || !isStr(license) || !isStr(pageUrl)) return null;
  return { name: v.name, image: { file, width, height, credit, license, pageUrl } };
}

export function readManifest(): BattleManifest[] {
  return JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) as BattleManifest[];
}

/** Every battle's sides, and whatever is wrong with opponents.json or the flags it names. */
export function deriveSides(manifest: BattleManifest[]): { sides: Map<string, BattleSide[]>; errors: string[] } {
  const opponents: unknown = existsSync(OPPONENTS_PATH) ? JSON.parse(readFileSync(OPPONENTS_PATH, 'utf8')) : {};
  const errors: string[] = [];
  const sides = new Map<string, BattleSide[]>();
  const known = new Set(manifest.map((b) => b.battleId));
  if (!isObj(opponents)) return { sides, errors: ['research/opponents.json: expected an object keyed by battleId'] };
  for (const key of Object.keys(opponents)) {
    if (!key.startsWith('_') && !known.has(key)) errors.push(`research/opponents.json: "${key}" is not a battle in the manifest`);
  }

  for (const battle of manifest) {
    const at = `research/opponents.json ${battle.battleId}`;
    const order = opponents[battle.battleId] ?? battle.availableFactions.map((f) => f.factionId);
    if (!Array.isArray(order)) {
      errors.push(`${at}: expected a list of sides`);
      continue;
    }
    const out: BattleSide[] = [];
    const listed = new Set<string>();
    for (const entry of order as unknown[]) {
      if (isStr(entry)) {
        const faction = battle.availableFactions.find((f) => f.factionId === entry);
        if (!faction) {
          errors.push(`${at}: "${entry}" is not one of the battle's factions`);
          continue;
        }
        listed.add(entry);
        // A briefing without a flag simply has none on the card.
        const flag = flagOf(faction.briefingFile);
        if (flag) out.push({ name: faction.factionName, factionId: faction.factionId, flag });
      } else if (isObj(entry) && isStr(entry.name)) {
        const flag = isStr(entry.flagFrom) ? flagOf(`${entry.flagFrom}.json`) : inlineFlag(entry.flag);
        if (flag) out.push({ name: entry.name, flag });
        else errors.push(`${at}: ${entry.name} needs "flagFrom" (a briefingId with a flag) or a whole "flag"`);
      } else {
        errors.push(`${at}: a side is a factionId or { name, flagFrom | flag }`);
      }
    }
    for (const f of battle.availableFactions) {
      if (!listed.has(f.factionId)) errors.push(`${at}: faction "${f.factionId}" is missing from the list`);
    }
    for (const side of out) {
      if (!existsSync(resolve(ROOT, 'public', side.flag.image.file))) errors.push(`${battle.battleId}: flag image public/${side.flag.image.file} does not exist`);
    }
    sides.set(battle.battleId, out);
  }
  return { sides, errors };
}
