# Archive brief (Rorke's Drift, both sides)

You work in /home/viralarchitect/projects/war-room. Read CLAUDE.md, then
.claude/skills/stage-briefing/SKILL.md (the rules, sections 2, 2b and 3), then the section
"Archive agent" of .claude/skills/stage-briefing/references/agent-prompts.md: that section is your
brief (tools, rules, deliverables, verification, report), with these fill-ins. Your task message
says which part of "What to find" is yours.

- {repo} = /home/viralarchitect/projects/war-room; {battleId} = rorkes_drift_1879;
  {briefingId} = rorkes_drift_1879__british (the dossier, exhibits.json, georeference/ and
  gazetteer.md you write to are that briefing's; the Zulu side will copy from it afterwards).
- The corpus file does not exist yet: do not wait for it and skip `npm run stage -- --sentences`.
  The spec is research/rorkes_drift_1879__british/spec.py (read its nodes and features).
- Decision moment: Lieutenant John Chard RE at the mission station at Rorke's Drift, Natal, between
  15:15 and 15:30 on 22 January 1879, on first news of Isandlwana, before any attack on the post.
  Anything showing the fight at the post, its ruins, the burnt hospital, graves, the dead, the
  later Fort Bromhead, or Isandlwana after the battle is an OUTCOME: a photograph or print made
  afterwards may show the place or the people only (afterTheFact: true), and almost every image of
  Rorke's Drift was made afterwards, so look closely at each frame and say what you rejected.
  Paintings and engravings of the defence (de Neuville, Lady Butler, the illustrated papers) are
  outcomes: not exhibits.
- Places and things the advisors talk about: the mission station (storehouse and hospital), the
  drift and the ponts on the Buffalo (Mzinyathi), the Oscarberg (Shiyane), Isandlwana hill and
  camp, Helpmekaar and its road, Fugitives' Drift, Lord Chelmsford's No. 3 Column, the 24th Foot,
  Chard's report of 25 January 1879 and the garrison return, mealie bags, wagons. People: Chard,
  Bromhead, Dalton, Surgeon Reynolds, Spalding, Lord Chelmsford; on the Zulu side Dabulamanzi
  kaMpande, Cetshwayo, men of the uThulwana and other regiments.
- Gazetteer area: `ZULULAND_BORDER` (built; `npm run -s gaz -- find ZULULAND_BORDER "<name>"`);
  the shared place table is research/rorkes_drift_1879__common/gazetteer.md. The theater frame is
  30.20 to 31.50 E, 28.80 to 28.05 S.
- Candidates already searched: research/rorkes_drift_1879__british/archive-candidates.txt. Beyond
  Commons and the Library of Congress, through `npm run -s fetch`: the National Army Museum
  (collection.nam.ac.uk), the UK National Archives, the British Library, the National Library of
  Scotland maps (maps.nls.uk), the David Rumsey collection, Wellcome Collection, the Royal
  Engineers Museum, the Campbell Collections (UKZN), the War Office "Narrative of the Field
  Operations" plates on archive.org (item zuluwar1879: published 1881, so hindsight as maps, but
  its text is a source), the Parliamentary Papers on archive.org. Blocked, do not work around:
  rorkesdriftvc.com, rct.uk, npg.org.uk, Medium.
- Verifiers and authors are editing research/rorkes_drift_1879__british/dossier.json at the same
  time: append with a short script that re-reads the file and writes it back in one step, every
  time; never write back a copy you read earlier. Do not run `npm run apply:votes`.
- Scratch space:
  /tmp/claude-1000/-home-viralarchitect-projects-war-room/64494699-b6cd-422b-9d8a-2af1479cd73a/scratchpad/archive-<your task>/
  (make your own folder; other agents share the scratchpad).
