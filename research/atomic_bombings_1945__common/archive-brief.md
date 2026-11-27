# Archive brief (Hiroshima and Nagasaki, 1945)

You work in /home/viralarchitect/projects/war-room. Read CLAUDE.md, then
.claude/skills/stage-briefing/SKILL.md (the rules, sections 2, 2b and 3), then the section
"Archive agent" of .claude/skills/stage-briefing/references/agent-prompts.md: that section is your
brief (tools, rules, deliverables, verification, report), with these fill-ins. Your task message
says which briefing and which part of "What to find" is yours. (The portrait agent reads
.claude/skills/stage-briefing/references/portraits.md instead, with the same fill-ins.)

- {repo} = /home/viralarchitect/projects/war-room. Two briefings, two battles:
  `hiroshima_1945__american` (battleId `hiroshima_1945`; President Truman at Potsdam, 24 to 25
  July 1945, as the order to use the bomb goes out) and `nagasaki_1945__american` (battleId
  `nagasaki_1945`; Major Sweeney in the B-29 Bockscar over Kokura, about 10:30 Japanese time on
  9 August 1945). You write to the dossier, exhibits.json, georeference/ (and portraits.json) of
  the briefing your task names; images go under public/exhibits/<its battleId>/. An image both
  briefings use is stored once and named in your report.
- The corpus files do not exist yet: do not wait for them and skip `npm run stage -- --sentences`.
  Scopes: research/<briefingId>/scope.md; a spec.py may appear while you work (read its nodes and
  features if it is there). What the scouts already found (catalogue pages, holders' words on
  rights) is in research/atomic_bombings_1945__common/scouts/ (t05, t06, t09, t10, t11 and t13
  most of all: grep them for "photograph", "Commons", "licen", "copyright"): start there, check
  each, then look further.
- THE OWNER'S RULINGS: after the order, the replay shows what the bomb did. Nobody is drawn on the
  chart; recorded words are quoted; ARCHIVE PHOTOGRAPHS OF THE INJURED AND THE DEAD MAY BE SHOWN
  (the owner chose this over cloud-and-ruins only). So bring them, where an archive holds them
  under terms the project can use (public domain, an open licence, or the holder's stated
  permission for non-commercial or educational use: the project is non-commercial and
  educational), each with the holder's own words on rights quoted in its catalogue claim, who
  made it, when and where. Do not pick for shock: pick what a claim in the dossier is about (the
  burns the surveys describe, the aid stations, the schoolchildren, Urakami). US government
  photographs (the Strategic Bombing Survey, the Army, the Navy, the Manhattan District: National
  Archives) are the safest. Japanese photographers' work of 1945 is NOT automatically free:
  Yoshito Matsushige's five photographs of 6 August (the Truman Library says "unaware of any
  copyright claims; use at your own risk"; the Chugoku Shimbun marks them all rights reserved) and
  Yosuke Yamahata's of 10 August (in copyright, Shogo Yamahata; one museum grants educational
  not-for-profit use on stated conditions) need a holder whose terms cover us, quoted exactly; if
  the terms are unclear or conflicting, do NOT download: list the item in your report with every
  holder's wording so the owner can rule.
- THE DATE RULE. An exhibit is shown BEFORE the order only if it existed at that briefing's moment
  and its room could have had it. Hiroshima (25 July 1945): the Trinity photographs of 16 July,
  the documents themselves as facsimiles (the Handy order, Groves's memorandum, the Target
  Committee summary, Bard's memorandum, the Potsdam Declaration, a MAGIC summary page, Truman's
  diary page: National Archives, Truman Library, National Security Archive scans, each with its
  stated terms), Potsdam conference photographs of 17 to 25 July, pre-strike reconnaissance of the
  target cities, B-29s and the 509th on Tinian in July. Nagasaki (9 August, 10:30): the crew and
  aircraft on Tinian before take-off, Fat Man on its cradle, pre-strike reconnaissance and target
  charts of Kokura and Nagasaki, the Hiroshima strike photographs the crews had been shown, and
  NOT the nose art (painted afterwards: say so if the aircraft photograph shows it). Everything
  after the moment (the clouds, the ruins, the injured, the dead, the surrender) is
  `afterTheFact: true` with a `note` that it is for the telling after the order; bring it all the
  same: the replay shows exhibits.
- NOT exhibits: paintings and drawings made later (including survivors' drawings, unless the
  holder's terms cover us and the note says when it was drawn), film stills from dramatisations,
  colourised photographs, modern photographs of memorials as subjects, anything AI-generated.
- MAPS. The Army Map Service city plans (1:12,500, 1945 to 1946; University of Texas
  Perry-Castañeda Library: Hiroshima, Nagasaki, Kokura, Omura, Isahaya, Yawata) are
  after the fact where they mark bomb damage: say what the sheet's own imprint says of its date
  and sources (quote it with `printedOn`), georeference it (8 or more control points: graticule
  ticks printed on the sheet are best, read with `npm run -s mapcrop`; then bridges and mapped
  features from the gazetteers `HIROSHIMA_BAY`, `NORTHERN_KYUSHU`), and report the misfit in
  metres. They show the 1945 shore and river channels, which today's chart does not: that is
  their main use. The Strategic Bombing Survey's and the Manhattan District's damage and fire
  maps (National Archives, the Survey's published reports on archive.org, Commons): if one is
  found with usable terms, georeference it too and TRACE the outline of the burnt-out or
  destroyed area as a list of [lon, lat] points into
  research/<briefingId>/georeference/<name>-outline.json with the sheet's legend wording, for a
  SURVEYED devastation outline in the replay. Wartime target charts listed on a site that states
  no rights are left alone unless the National Archives' own catalogue page for the item is found.
- Beyond Commons and the Library of Congress, through `npm run -s fetch` and `npm run -s archive`:
  the US National Archives catalog (catalog.archives.gov: API JSON), the Truman Library's
  photograph and document pages, the Naval History and Heritage Command (TLS fails for scripts:
  hand-off), the Air Force's and the National Museum of the US Air Force's pages, the Department
  of Energy's and Los Alamos's Flickr and history pages (state the terms as printed), the
  Hiroshima Peace Memorial Museum's and Nagasaki museum's databases (quote their terms; most are
  not open), the Japanese National Diet Library digital collections, the Perry-Castañeda map
  library, the David Rumsey collection, archive.org scans of the Survey's reports. Commons serves
  only its standard thumbnail widths: use `npm run -s archive -- get`. A blocked download goes in
  your report as a hand-off line (item, page URL, direct file URL, target path), not a retry loop.
- The two dossiers share claim ids c001 to c927: append yours with ids prefixed `x_`, with a
  script that re-reads the file and writes it back in one step, every time (an author is editing
  the dossier right now; never write back a copy you read earlier). Do not run `npm run apply:votes`.
- PORTRAITS (the portrait agent only). Hiroshima: the commander is Harry S. Truman; advisers
  Henry L. Stimson, George C. Marshall, James F. Byrnes; recorded people of the documents Leslie
  R. Groves and Ralph A. Bard (and William D. Leahy in case he is used). Nagasaki: the commander
  is Charles W. Sweeney; advisers Frederick L. Ashworth, Kermit K. Beahan, Fred J. Olivi (and
  James F. Van Pelt, John D. Kuharek, Edward K. Buckley, Jacob Beser in case). Photographs of
  1945 or close to it, US government where possible; the group photograph of the Bockscar crew
  may be cropped per man if the catalogue names who stands where (say so in `identification`).
  Flags: the 48-star flag of the United States is already in the corpus (find the file used by
  the Guadalcanal or Normandy briefings and reuse it); the opponent's flag for
  research/opponents.json is the flag of Japan as flown in 1945 (the Hinomaru was the de facto
  national flag, not yet statutory: name it so), reusing the file the Japanese Guadalcanal
  briefings use if there is one. Report the opponents.json entries you propose; do not edit that file.
- Scratch space: research/atomic_bombings_1945__common/scratch/archive-<your task>/ (your own folder).
- Do not launch subagents. Do not commit.
