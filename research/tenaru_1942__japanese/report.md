# Research report: tenaru_1942__japanese

- **Decision moment:** Colonel Ichiki, east of the Ilu, night of 20 August 1942: attack the airfield tonight with the first echelon alone?
- **Advisers:** Futami Akisaburo (OPS); Tanaka Raizo (LOGISTICS). No WEATHER adviser: nobody is documented reporting weather.
- **Counts:** 35 dossier sources, 157 claims (31 verified by 3 votes, 5 cut, the rest sourced only). The briefing cites 9 sources across 3 nodes and 6 map features, and draws on 39 claims (claims-used.json).
- **Method (lean, shared with the other side):** 2 side-specific scouts plus 3 shared scouts (positions, outcome, counterfactuals) in research/tenaru_1942__shared, plus two biography scouts for all four battles; 3-vote verification of the HIGH claims the briefing uses (3 ballots in this dossier's verify folder; claims shared with the other side verified once); one independent fact-check (fact-check.md). All subagents ran on Sonnet. The briefing text is generated from spec.py by research/guadalcanal_1942__common/build.py.
- **Risk decisions:** appointments and birth details from reference biographies were treated as LOW when the quote was machine-found, as in earlier runs. A HIGH claim resting on a single secondary publisher was sent to verifiers with the instruction to find a second publisher, and cut when none was found.
- **Skin and map:** `wwii-plotting-room` (the right era). Theater `GUADALCANAL` is new: OpenStreetMap coastline for islands wholly inside the frame, open-data streams and relief (no roads: the 1942 tracks are not the modern network). Coordinates are modern GeoNames/OpenStreetMap points for the places the sources name (research/guadalcanal_1942__common/gazetteer.md).
- **Staging:** 20 beats, one per sentence; 4 exhibits (0 archival, 4 reconstructed). No archival image met the sourcing and fog-of-war rules. No period map with an open licence and enough control points was found, so nothing is laid under the chart.
- **Notable cuts and caveats:**
  - Thin record: no officer of Ichiki's staff is documented well enough to be given a voice, and no Japanese-side source for his own beliefs is free online. Three nodes, two advisers, neither of whom was present: Futami stands for the army's instructions, Tanaka for the shipping plan.
  - The sources disagree on why he attacked at once (shaken at being discovered: Hough, Miller; encouraged by reports of an American withdrawal to Tulagi: Japanese Monograph 45) and on how he died; the debrief gives both.
  - Cut: the pre-written diary story, the detachment's rations and guns, named company officers, Ichiki's birthplace (none sourced on an opened page); 'the Americans know you are ashore' (its claim was not verified).
  - The wait and inland options are not recorded as put to him.
