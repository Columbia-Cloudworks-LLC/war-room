# Research report: edsons_ridge_1942__japanese

- **Decision moment:** Major General Kawaguchi, 13 September 1942, after the first night's scattered attack: attack again tonight?
- **Advisers:** Futami Akisaburo (INTEL); Oka Akinosuke (OPS). No WEATHER adviser: nobody is documented reporting weather.
- **Counts:** 33 dossier sources, 178 claims (37 verified by 3 votes, 3 cut, the rest sourced only). The briefing cites 11 sources across 3 nodes and 6 map features, and draws on 44 claims (claims-used.json).
- **Method (lean, shared with the other side):** 2 side-specific scouts plus 3 shared scouts (positions, outcome, counterfactuals) in research/edsons_ridge_1942__shared, plus two biography scouts for all four battles; 3-vote verification of the HIGH claims the briefing uses (9 ballots in this dossier's verify folder; claims shared with the other side verified once); one independent fact-check (fact-check.md). All subagents ran on Sonnet. The briefing text is generated from spec.py by research/guadalcanal_1942__common/build.py.
- **Risk decisions:** appointments and birth details from reference biographies were treated as LOW when the quote was machine-found, as in earlier runs. A HIGH claim resting on a single secondary publisher was sent to verifiers with the instruction to find a second publisher, and cut when none was found.
- **Skin and map:** `wwii-plotting-room` (the right era). Theater `GUADALCANAL` is new: OpenStreetMap coastline for islands wholly inside the frame, open-data streams and relief (no roads: the 1942 tracks are not the modern network). Coordinates are modern GeoNames/OpenStreetMap points for the places the sources name (research/guadalcanal_1942__common/gazetteer.md).
- **Staging:** 22 beats, one per sentence; 3 exhibits (0 archival, 3 reconstructed). No archival image met the sourcing and fog-of-war rules. No period map with an open licence and enough control points was found, so nothing is laid under the chart.
- **Notable cuts and caveats:**
  - Thin record: three nodes, two advisers, neither with him (Futami for the army's orders and estimates; Oka, thirty miles west, for the detachment's plan). Battalion commanders are not named in any free official history opened.
  - What happened on the first night comes from the Marine Corps History Division's raider study (Hoffman).
  - Cut: Kawaguchi's request about naval gunfire (the NIDS PDF could not be read by two of three verifiers), the Combined Fleet 'kept supporting' line (wrong attribution), the 'third attack far less intense' detail, any surrender-ceremony story.
  - Tasimboko is not in the gazetteers used and is plotted at Taivu Point.
