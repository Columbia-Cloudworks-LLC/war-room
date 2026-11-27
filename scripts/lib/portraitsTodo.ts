/**
 * research/portraits-to-generate.md: everyone a briefing shows without a
 * portrait, with what is needed to generate one. The file is written by
 * `npm run make:portraits-todo`, never by hand, from two places:
 *
 *   the corpus                      who is on the list. A person is listed if,
 *                                   and only if, a briefing in manifest.json
 *                                   shows them (the commander, or an advisor)
 *                                   with no portrait, or with one whose image
 *                                   file is not on disk.
 *   research/portrait-briefs.json   what to generate: for each person the path
 *                                   to save the image at, the sourced basis
 *                                   (`who`, `dress`), what was searched and the
 *                                   prompt; `appearsIn` ties a brief to its
 *                                   places in the corpus ("<briefingId>:<ROLE>",
 *                                   ROLE an advisor's role or COMMANDER).
 *
 * Order: groups by the date of the earliest battle a member is missing from,
 * people within a group likewise, then by their place in the briefing. A
 * person with no brief is listed under their battle as "brief not written".
 * `npm run validate:corpus` fails when the file is out of date.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { BattleManifest, FactionBriefing, Portrait } from '../../src/types/briefing';

const ROOT = resolve(import.meta.dirname, '../..');
export const TODO_PATH = resolve(ROOT, 'research/portraits-to-generate.md');
const BRIEFS_PATH = resolve(ROOT, 'research/portrait-briefs.json');

interface Brief {
  id: string;
  group: string;
  title: string;
  saveAs: string;
  appearsIn: string[];
  who: string;
  dress: string;
  searched?: string;
  prompt: string;
}
interface Briefs {
  groups: Record<string, { title: string; note?: string }>;
  people: Brief[];
}

/** One place in the corpus where a person is shown without a portrait. */
interface Gap {
  key: string;
  briefingId: string;
  battle: BattleManifest;
  order: number;
  role: string;
  name: string;
  post: string;
  traits?: string;
}

/** Battles in order of date: the year first (it may be negative), then the rest of the stamp. */
const when = (date: string): [number, string] => [Number(/^-?\d+/.exec(date)?.[0] ?? 0), date];
const earlier = (a: Gap, b: Gap) => when(a.battle.date)[0] - when(b.battle.date)[0] || when(a.battle.date)[1].localeCompare(when(b.battle.date)[1]) || a.briefingId.localeCompare(b.briefingId) || a.order - b.order;

function gaps(manifest: BattleManifest[]): Gap[] {
  const lacks = (p: Portrait | undefined) => !p || !existsSync(resolve(ROOT, 'public', p.image.file));
  const out: Gap[] = [];
  for (const battle of manifest)
    for (const faction of battle.availableFactions) {
      const briefingId = faction.briefingFile.replace(/\.json$/, '');
      const b = JSON.parse(readFileSync(resolve(ROOT, 'public/corpus', faction.briefingFile), 'utf8')) as FactionBriefing;
      const at = { briefingId, battle };
      if (lacks(b.commander?.portrait)) out.push({ ...at, key: `${briefingId}:COMMANDER`, order: 0, role: 'COMMANDER', name: b.commander ? `${b.commander.rank} ${b.commander.name}` : b.commanderTitle, post: b.commanderTitle });
      b.advisors.forEach((a, i) => {
        if (a.document || !lacks(a.portrait)) return;
        const s = a.speaker;
        out.push({ ...at, key: `${briefingId}:${a.role}`, order: i + 1, role: a.role, name: `${a.rank} ${a.name}`, post: a.post, traits: `${s.gender === 'FEMALE' ? 'woman' : 'man'}, ${s.age}${s.assumed ? ' (assumed)' : ''}` });
      });
      const seen = new Set<string>();
      Object.values(b.nodes).forEach((n, i) => {
        const r = n.records;
        if (!r || !lacks(r.portrait) || seen.has(r.name)) return;
        seen.add(r.name);
        out.push({ ...at, key: `${briefingId}:${n.nodeId}`, order: 10 + i, role: 'RECORDED', name: `${r.rank} ${r.name}`.trim(), post: r.post });
      });
    }
  return out.sort(earlier);
}

export function renderPortraitsTodo(manifest: BattleManifest[]): { text: string; listed: number; unbriefed: number; spare: string[]; errors: string[] } {
  const briefs = JSON.parse(readFileSync(BRIEFS_PATH, 'utf8')) as Briefs;
  const all = gaps(manifest);
  const errors: string[] = [];
  const briefOf = new Map<string, Brief>();
  for (const p of briefs.people) {
    if (!briefs.groups[p.group]) errors.push(`portrait-briefs.json: ${p.id} names group "${p.group}", which is not in groups`);
    for (const key of p.appearsIn) {
      if (briefOf.has(key)) errors.push(`portrait-briefs.json: ${key} is claimed by both ${briefOf.get(key)!.id} and ${p.id}`);
      briefOf.set(key, p);
    }
  }

  // Sections: a brief's group, or for a person with no brief the battle they are missing from.
  interface Entry { title: string; brief?: Brief; gaps: Gap[] }
  interface Section { title: string; note?: string; entries: Entry[] }
  const sections = new Map<string, Section>();
  const entries = new Map<string, Entry>();
  for (const g of all) {
    const brief = briefOf.get(g.key);
    const sectionKey = brief ? `group:${brief.group}` : `battle:${g.battle.battleId}`;
    const section = sections.get(sectionKey) ?? sections.set(sectionKey, brief ? { title: briefs.groups[brief.group]?.title ?? brief.group, note: briefs.groups[brief.group]?.note, entries: [] } : { title: g.battle.title, entries: [] }).get(sectionKey)!;
    const entryKey = brief ? `brief:${brief.id}` : `${sectionKey}:${g.name}`;
    let entry = entries.get(entryKey);
    if (!entry) {
      entry = { title: brief?.title ?? g.name, brief, gaps: [] };
      entries.set(entryKey, entry);
      section.entries.push(entry);
    }
    entry.gaps.push(g);
  }

  const lines = [
    '# Portraits to generate',
    '',
    '<!-- Written by `npm run make:portraits-todo`. Do not edit: change the briefing, or research/portrait-briefs.json, and run it again. -->',
    '',
    'Everyone a briefing shows without a portrait. **The rule:** a person is on this list if, and only if, a briefing in the corpus shows them (as its commander or as an advisor) with no portrait. Add the portrait (`research/<id>/portraits.json`, then `npm run stage -- <id>`), run `npm run make:portraits-todo`, and they are gone from it. What to generate for each comes from `research/portrait-briefs.json`.',
    '',
    'No likeness of any kind was found in a free archive for the people with a brief below (searched: Wikimedia Commons, Library of Congress, and per person as noted). Each is generated by hand, saved at the path given, and then wired in with `generated: { model, basis }` so the skin marks it "AI". Tell Claude which tool made it: the credit goes in the debrief.',
    '',
    '**For every image:** head and shoulders, 4:5 portrait (e.g. 800 × 1000), face centred in the upper half, plain dark neutral background, no text, no frame, no border. Facts marked *(sourced)* come from the briefing\'s research; anything marked *(not sourced)* is period-typical only, so keep it plain and generic rather than specific.',
    '',
  ];
  let unbriefed = 0;
  for (const section of sections.values()) {
    lines.push(`## ${section.title}`, '');
    if (section.note) lines.push(section.note, '');
    for (const e of section.entries) {
      lines.push(`### ${e.title}`);
      const where = e.gaps.map((g) => `\`${g.briefingId}\` (${g.role === 'COMMANDER' ? 'commander' : g.role === 'RECORDED' ? 'recorded in the document read aloud' : `advisor, ${g.role}`}${g.traits ? `: ${g.traits}` : ''})`).join('; ');
      if (e.brief) {
        lines.push(`- **Save as:** \`${e.brief.saveAs}\``, `- **Shown without a portrait in:** ${where}`, `- **Who:** ${e.brief.who}`, `- **Dress:** ${e.brief.dress}`);
        if (e.brief.searched) lines.push(`- **Searched also:** ${e.brief.searched}`);
        lines.push(`- **Prompt:** ${e.brief.prompt}`, '');
      } else {
        unbriefed++;
        lines.push(`- **Shown without a portrait in:** ${where}`, `- **Post:** ${[...new Set(e.gaps.map((g) => g.post))].join('; ')}`, '- **Brief not written.** No archive search is recorded for this person and no basis has been sourced: search first (`.claude/skills/stage-briefing/references/portraits.md`), and only if no rendition of any kind exists add a brief to `research/portrait-briefs.json`.', '');
      }
    }
  }
  if (!all.length) lines.push('Nobody: every commander and advisor in the corpus has a portrait.', '');

  const needed = new Set(all.map((g) => g.key));
  const spare = briefs.people.filter((p) => !p.appearsIn.some((k) => needed.has(k))).map((p) => p.id);
  return { text: lines.join('\n'), listed: entries.size, unbriefed, spare, errors };
}
