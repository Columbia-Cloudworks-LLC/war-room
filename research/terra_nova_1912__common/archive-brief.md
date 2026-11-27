# Archive brief (Scott's polar journey, 1911 to 1912)

You work in /home/viralarchitect/projects/war-room. Read CLAUDE.md, then
.claude/skills/stage-briefing/SKILL.md (the rules, sections 2, 2b and 3), then the section
"Archive agent" of .claude/skills/stage-briefing/references/agent-prompts.md: that section is your
brief (tools, rules, deliverables, verification, report), with these fill-ins. Your task message
says which part of "What to find" is yours.

- {repo} = /home/viralarchitect/projects/war-room. Three briefings on one journey, each its own
  battle in the manifest, all in Captain Scott's tent:
  `terra_nova_pole_party_1912__british` (3 January 1912, 87°32' S: who goes on to the Pole),
  `terra_nova_buckley_1912__british` (8 February 1912, under Mount Buckley at the head of the
  Beardmore Glacier, returning: stop to geologise or march) and
  `terra_nova_barrier_1912__british` (11 March 1912, on the Barrier north of Mount Hooper: Oates
  can go no further). The Buckley briefing is the pilot and is built first.
  Images go ONCE under public/exhibits/terra_nova_1912/. Write each exhibit and its catalogue claim
  into research/terra_nova_buckley_1912__british/exhibits.json and dossier.json, and say in each
  exhibit's `note` which of the three briefings it may be shown in BEFORE the order (see the date
  rule below); the orchestrator copies what the other two use. The three dossiers share claim ids
  c001 to c685: append yours with ids prefixed `x_`, with a script that re-reads the file and
  writes it back in one step (an author is editing the dossier right now; never write back a copy
  you read earlier). Do not run `npm run apply:votes`.
- The corpus files do not exist yet: do not wait for them and skip `npm run stage -- --sentences`.
  Scopes: research/<briefingId>/scope.md; a spec.py may appear while you work (read its nodes and
  features if it is there). Places and coordinates: research/terra_nova_1912__common/gazetteer.md;
  `npm run -s gaz -- find ROSS_BARRIER_TO_POLE "<name>"` (peaks and capes only). What the scouts
  already found (catalogue pages, licences) is in research/terra_nova_1912__common/scouts/9-papers.json
  (photographs) and 7-positions.json (maps): start there, check each, then look further.
- THIS EXPEDITION WAS PHOTOGRAPHED, and its photographs and maps are old enough to be public
  domain in most archives; state each licence in the archive's own words all the same.
  THE DATE RULE: an image may be shown before the order only in a briefing whose decision date is
  on or after the day it was made, and only if it shows nothing that briefing's tent had not seen.
  So: Ponting's and the officers' photographs of 1911 (the motors, the ponies on the Barrier, the
  dogs, depots, man-hauling, the Beardmore in December 1911, portraits in the hut) suit all three;
  Bowers's photographs at the Pole and of the Norwegian tent (17 to 18 January 1912) suit Buckley
  and the Barrier but are the OUTCOME for the pole-party briefing; anything from the search of
  November 1912 (the tent, the cairn, the grave) is the outcome for all three and is not an
  exhibit before the gate anywhere: bring it only if marked `afterTheFact: true` with a note that
  it is for the debrief. Published maps: Shackleton's maps of 1909 existed and were the best
  knowledge of the Beardmore; the expedition's own printed charts of 1913 are afterTheFact.
- NOT exhibits: paintings and book illustrations imagining a scene; film stills (including
  Ponting's staged tent scene if the catalogue says it was posed at Cape Evans: usable only with
  that said); modern photographs of monuments; anything AI-generated. Portraits of people as faces
  are another agent's job.
- Beyond Commons and the Library of Congress, through `npm run -s fetch`: the Alexander Turnbull
  Library / National Library of New Zealand (natlib.govt.nz, DigitalNZ API), the State Library of
  New South Wales, Te Papa, Canterbury Museum, the Royal Collection Trust, the Wellcome Collection,
  the Biodiversity Heritage Library (the scanned plates and maps of Scott's Last Expedition and the
  expedition's scientific reports), archive.org scans of the same books, the David Rumsey
  collection, the Natural History Museum data portal. SPRI's Freeze Frame answered 404 to the
  scouts: try once, do not loop. www.gutenberg.org is refusing automated fetches today: leave it.
  Commons serves only its standard thumbnail widths: use `npm run -s archive -- get`. A blocked
  download goes in your report as a hand-off line (item, page URL, direct file URL, target path),
  not a retry loop.
- A MAP on this theater is georeferenced on the polar plane: put `"polar": { "up": 170 }` in the
  control-point file and `npm run georeference` fits it there (the theater ROSS_BARRIER_TO_POLE is
  a polar stereographic sheet with the 170 E meridian straight up). Control points: graticule
  crossings printed on the sheet are best (read the labels with `npm run -s mapcrop`), then mapped
  peaks and capes from the gazetteer. Longitudes west of 180 are written past 180 (164 W = 196).
  Report the misfit in kilometres as well as metres; these are exploration maps and a fit of some
  kilometres is honest if said.
- Scratch space: research/terra_nova_1912__common/scratch/archive-<your task>/ (your own folder).
