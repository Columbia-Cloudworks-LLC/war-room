/**
 * Writes each battle's `sides` (the flags on its scenario card) into
 * public/corpus/manifest.json, from the briefings' flags and
 * research/opponents.json. Run after adding a briefing, changing a flag, or
 * editing opponents.json.
 *   npm run make:sides
 */
import { writeFileSync } from 'node:fs';
import { deriveSides, MANIFEST_PATH, readManifest } from './lib/sides';

const manifest = readManifest();
const { sides, errors } = deriveSides(manifest);
if (errors.length) {
  console.error(`✗ sides not written\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
for (const battle of manifest) {
  const found = sides.get(battle.battleId) ?? [];
  if (found.length) battle.sides = found;
  else delete battle.sides;
  console.log(`${battle.battleId}: ${found.map((s) => s.name).join(' | ') || 'no flags'}`);
}
writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
