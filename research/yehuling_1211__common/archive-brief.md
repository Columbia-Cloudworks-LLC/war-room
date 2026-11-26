# Archive brief (Yehuling, 1211)

You work in /home/viralarchitect/projects/war-room. Read CLAUDE.md, then
.claude/skills/stage-briefing/SKILL.md (the rules, sections 2, 2b and 3), then the section
"Archive agent" of .claude/skills/stage-briefing/references/agent-prompts.md: that section is your
brief (tools, rules, deliverables, verification, report), with these fill-ins. Your task message
says which part of "What to find" is yours.

- {repo} = /home/viralarchitect/projects/war-room. One battle (battleId `yehuling_1211`), two
  briefings: `yehuling_1211__mongol` (Chinggis Khan's camp before the Yehuling ridge, 1211, deciding
  how to fight the Jin host on it) and `yehuling_1211__jin` (the Jin field army's headquarters on the
  north-western frontier, 1211, after Fuzhou has fallen: strike the Mongols with cavalry now, wait
  for horse and foot together, or fall back). Images go once under public/exhibits/yehuling_1211/.
  Write each exhibit and its catalogue claim into research/yehuling_1211__mongol/exhibits.json and
  dossier.json, and say in the exhibit's note which side(s) it suits; the orchestrator copies what
  the Jin side uses (the two dossiers share claim ids up to c457: append yours with ids prefixed
  `x_` so they never collide, using a script that re-reads the file and writes it back in one step:
  two authors are editing both dossiers right now. Never write back a copy you read earlier. Do not
  run `npm run apply:votes`).
- The corpus files do not exist yet: do not wait for them and skip `npm run stage -- --sentences`.
  The scopes are research/<briefingId>/scope.md; a spec.py may appear in each folder while you work
  (read its nodes and features if it is there). Places, spellings and coordinates:
  research/yehuling_1211__common/gazetteer.md. The local gazetteer NORTH_CHINA_FRONTIER is built
  (`npm run -s gaz -- find NORTH_CHINA_FRONTIER "<Chinese name>"`). Frame: 112.2 to 118.0 E, 39.6 to
  42.4 N.
- Nothing was photographed, and no map or picture made at the time of the battle survives. So every
  image is one of: (a) an object of the period as a museum catalogues it (Jin dynasty coins of the
  Da'an reign 1209 to 1211, a Jin official seal, Jin or Mongol arms and armour, horse gear, a Jin
  stele or tomb mural showing soldiers or horsemen, a paiza), dated by the catalogue; (b) a later
  view of a place as it stands (afterTheFact: true) that shows the place only and says what in the
  frame is later than 1211 (the Yehuling ridge and the plateau edge at Zhangbei; the Jin frontier
  trench, 金界壕, as it survives; Juyong pass, whose standing walls and Cloud Platform are Yuan and
  Ming: usable only captioned as later; the Xuanhua walls are Ming); (c) a later map or document
  that carries the geography (a Ming frontier map of Xuanfu, a Qing or nineteenth-century map of
  Zhili showing Kalgan, Wanquan, Xuanhua and the ridge; a page of a printed edition of the Jin shi
  or Yuan shi or of a Rashid al-Din manuscript), dated honestly and afterTheFact.
  NOT exhibits: paintings, miniatures and book illustrations imagining THIS battle or any person as
  a likeness (the fourteenth-century Jami al-tawarikh miniatures of Mongol cavalry are usable only
  as "a Persian painter's picture of Mongol horsemen, made about a century later", never as this
  battle, and never if they show a victory or a siege: no outcomes); film stills; modern statues
  and the modern Yehuling monument or theme park as subjects; anything AI-generated. Portraits of
  people and the flags are another agent's job.
- Wikipedia and Baidu Baike are never evidence for what a place or object is: quote the holder's
  catalogue record or the Commons file page's own description and licence lines.
- Beyond Commons and the Library of Congress, through `npm run -s fetch`: the Met open-access API,
  the British Museum collection, the Cleveland Museum of Art open-access API, the Smithsonian
  (Freer and Sackler) open access, the National Palace Museum Taipei open data, the Harvard Art
  Museums, the David Rumsey collection, the Perry-Castañeda map library, archive.org atlases, the
  Bibliothèque nationale (Gallica answers 403 to scripts: leave it). A blocked download goes in
  your report as a hand-off line (item, page URL, target path), not a retry loop. Commons serves
  only its standard thumbnail widths: use `npm run -s archive -- get`.
- Scratch space: /tmp/claude-1000/-home-viralarchitect-projects-war-room/d2436a5c-8df4-44a0-903a-ca482707eb20/scratchpad/archive-<your task>/ (make your own folder).
