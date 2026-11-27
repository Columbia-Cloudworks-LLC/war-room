// fallow-ignore-file unused-file
/** Validates one corpus file: `npx tsx research/terra_nova_1912__common/engine-shots/check.ts polar_test__x`. */
import { readFileSync } from 'node:fs';
import { validateFactionBriefing } from '../../../src/lib/validateBriefing';
const r = validateFactionBriefing(JSON.parse(readFileSync(`public/corpus/${process.argv[2]}.json`, 'utf8')));
console.log(r.ok ? 'valid' : r.errors.join('\n'));
