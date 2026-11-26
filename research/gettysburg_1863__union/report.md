# Research report: gettysburg_1863__union

- **Decision moment:** Meade's council of war at the Leister house, night of 2 July 1863: stay or retire nearer the base of supplies; attack or await attack.
- **Advisors:** Butterfield (OPS), Sharpe (INTEL), Ingalls (LOGISTICS). No WEATHER advisor: nobody is documented reporting weather.
- **Counts:** 46 dossier sources, 185 claims (48 verified by 3 votes, 135 sourced only, 2 cut). The briefing cites 28 sources across 5 nodes and 6 map features, and draws on 63 claims (claims-used.json).
- **Method (lean, shared with the Confederate briefing):** 2 side-specific scouts plus 3 shared scouts (positions, outcome, counterfactuals) in research/gettysburg_1863__shared; 3-vote verification of the HIGH claims the briefing uses (48 of 48 verified in round 1; shared claims verified once and applied to both dossiers); one independent fact-check (fact-check.md). All subagents ran on Sonnet.
- **Risk decisions:** attributed assessments (the counterfactual outcomes: "Hunt judged…", "Hancock testified…"), advisors' appointments and birth details, and gazetteer places were treated as LOW when the quote was machine-found, as in the Waterloo run.
- **Skin and map:** placeholder `wwii-plotting-room` skin; new `SOUTHERN_PENNSYLVANIA` theater (inland, so plain land with 19 place names). Coordinates are modern Nominatim points for the places the sources name (gazetteer.md). The clump of trees is plotted at the High Water Mark monument.
- **Notable cuts and caveats:**
  - The 9 p.m. start of the council rests on one secondary source and was not verified, so the briefing says "late evening". The manifest's `1863-07-02T21:00` is therefore approximate.
  - Sharpe's report to the council rests on American Heritage and a U.S. Army history article; no free primary source puts him in the room, and Gibbon's list of twelve does not name him. The popular "we have got them nicked" exchange was not found in a free source and is not used.
  - Ingalls is not recorded at the council. His words come from his telegram of 1 July, Meade's dispatches and Hunt. Nothing free online gives rations or forage on hand that night ("one day's rations" could not be sourced and is not used).
  - Lincoln's unsent letter to Meade was verified but rests on one secondary transcription, so it is not used. Fremantle's account of Lee after the repulse was cut because Project Gutenberg was down; Longstreet's "It was all my fault" is used instead.
  - The council's corps figures sum to 57,500 on the Official Records page against the printed total of 58,000 (Battles and Leaders prints 12,500 for one corps); the briefing uses only the total.
  - Meade's report is cited from the civilwar.com Official Records pages; a wiki transcription the scouts also used is not cited in the briefing.
  - The enemy plot (Seminary Ridge) rests on Longstreet's statement about the morning of 3 July and is held at PROBABLE.
