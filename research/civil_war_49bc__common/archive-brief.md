# Archive brief (Caesar and Pompey, January 49 BC)

You work in /home/viralarchitect/projects/war-room. Read CLAUDE.md, then
.claude/skills/stage-briefing/SKILL.md (the rules, sections 2, 2b and 3), then the section
"Archive agent" of .claude/skills/stage-briefing/references/agent-prompts.md: that section is your
brief (tools, rules, deliverables, verification, report), with these fill-ins. Your task message
says which briefing and which part of "What to find" is yours.

- {repo} = /home/viralarchitect/projects/war-room. Two briefings, two battles:
  `rubicon_49bc__caesarian` (battleId `rubicon_49bc`; Caesar halted at the Rubicon on the road from
  Ravenna to Ariminum, night of about 10 to 11 January 49 BC, before crossing) and
  `rome_abandoned_49bc__pompeian` (battleId `rome_abandoned_49bc`; Pompey in Rome about 17 January
  49 BC, deciding whether to hold the city or leave it). You write to the dossier, exhibits.json,
  georeference/ and gazetteer.md of the briefing your task names; images go under
  public/exhibits/<its battleId>/.
- The corpus files do not exist yet: do not wait for them and skip `npm run stage -- --sentences`.
  The scopes are research/<briefingId>/scope.md; a spec.py may appear in the same folder while you
  work (read its nodes and features if it is there).
- Nothing was photographed, and no map or picture made at the time survives. So every image is
  one of: (a) an ancient object close to the date, as a museum catalogues it (a coin struck by
  Caesar's moving mint in 49 to 48 BC, a coin of the consuls of 49, a legionary's helmet or sling
  bullet of the period, an inscription), dated by the catalogue; (b) a later view of a place as it
  stands (afterTheFact: true), which must show the place only and say what in the frame is later
  than 49 BC (the Arch of Augustus at Rimini is of 27 BC, the Bridge of Tiberius later still, the
  standing Senate house is later, the columns of the Temple of Saturn are a late rebuilding: each
  usable only captioned as later, or not at all if the later thing is the subject); (c) a later
  map or document that carries the ancient geography (the Peutinger Table's segment with
  "Rubico", a manuscript of Cicero's letters), dated honestly and afterTheFact.
  NOT exhibits: paintings, engravings and book illustrations imagining the crossing, the Senate
  scene or any person (they are inventions and outcomes); film stills; modern statues and the
  monument at Savignano as subjects; anything AI-generated; anything showing the outcome for that
  briefing (for Caesar's: Rome emptied, Corfinium, Pharsalus; for Pompey's: the same and his
  death). Portraits of people are another agent's job: skip busts and coin portraits as faces.
- Gazetteer: the `ITALIA` area may not be built yet (`npm run -s gaz -- find ITALIA "<name>"`; if it
  says the area is missing, use the coordinates in src/components/skins/WWIIPlottingRoom/basemaps/italia.ts
  and on dossier claims). The theater frame is about 9.2 to 19.1 E, 40.3 to 45.0 N.
- Beyond Commons and the Library of Congress, through `npm run -s fetch`: the British Museum
  collection, the American Numismatic Society (numismatics.org, CRRO: Roman Republican Coinage
  online, open data), the Met open-access API, the Walters, Yale University Art Gallery, the
  Rijksmuseum, the David Rumsey collection, the Perry-Castañeda map library (Shepherd's Historical
  Atlas), archive.org atlases (Kiepert's Atlas Antiquus, Spruner-Menke, Smith's Atlas of Ancient
  Geography). Blocked sites are left alone (Pleiades, JSTOR); a blocked download goes in your
  report as a hand-off line (item, page URL, target path), not a retry loop. Commons serves only
  its standard thumbnail widths: use `npm run -s archive -- get`.
- Authors are editing the dossiers at the same time: append with a short script that re-reads the
  file and writes it back in one step, every time; never write back a copy you read earlier. Do
  not run `npm run apply:votes`.
- Scratch space: /tmp/claude-1000/-home-viralarchitect-projects-war-room/a0de1017-51fb-4b78-9382-74bd4b15e2b5/scratchpad/archive-<your task>/
  (make your own folder; other agents share the scratchpad).
