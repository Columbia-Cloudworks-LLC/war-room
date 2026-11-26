/**
 * Writes research/portraits-to-generate.md: everyone a briefing shows without
 * a portrait, each with its generation brief. The rule and the inputs are in
 * scripts/lib/portraitsTodo.ts. Run after adding a portrait or a briefing.
 *   npm run make:portraits-todo
 */
import { writeFileSync } from 'node:fs';
import { renderPortraitsTodo, TODO_PATH } from './lib/portraitsTodo';
import { readManifest } from './lib/sides';

const { text, listed, unbriefed, spare, errors } = renderPortraitsTodo(readManifest());
if (errors.length) {
  console.error(`✗ portraits-to-generate.md not written\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
writeFileSync(TODO_PATH, text);
console.log(`✓ portraits-to-generate.md: ${listed} people without a portrait${unbriefed ? `, ${unbriefed} of them with no brief yet` : ''}`);
if (spare.length) console.log(`  briefs no longer needed (their people have portraits now; remove them from research/portrait-briefs.json): ${spare.join(', ')}`);
