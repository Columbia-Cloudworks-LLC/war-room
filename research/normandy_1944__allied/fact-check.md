# Fact-check: normandy_1944__allied

Checked 2026-11-18 against `research/normandy_1944__allied/dossier.json` (62 usable claims out of 117, per `usableClaims()`), with targeted look-ups in the cached source pages.

## Summary

| Classification | Count |
|---|---|
| Statements checked | 195 |
| OK | 182 |
| OVERSTATED | 6 |
| UNCITED | 2 |
| LEAK | 0 |
| UNSUPPORTED | 5 |

Scope of the walk: advisors (8), setting (3), the six nodes (titles, summaries, transcripts, crosshairs: 80), map features (22), decision gate prompt, choices and historical outcome (25), ground truth (31), ground-truth map (22), editorial note (4).

Cut claims: nothing in the briefing rests on **c059** (Cherbourg capture-date estimates) or **c094** (sea-state figures). Cherbourg appears only in the ground truth, through c109 and c110 (surrender date, demolition, first ships, 90 percent over the beaches). The swamping at Omaha rests on c096, not on wave or wind figures. One belief that pointed at c059 ("until a port is taken") is now cut (see below).

No hindsight leaks were found. Transcripts and plots draw only on AT_THE_TIME claims. HINDSIGHT material appears only in the choice outcomes, historical outcome, ground truth and ground-truth map.

## Changes

| # | Where | Before | After | Class | Reason |
|---|---|---|---|---|---|
| 1 | advisors[INTEL].post | "Chief of Intelligence (G-2), SHAEF" | "Chief of Intelligence, SHAEF" | UNSUPPORTED | Pogue (c035) calls Strong "chief of intelligence". Pogue ch. IV uses "SHAEF G-2" only for the division and calls Strong "G-2 of Allied Force Headquarters", so no quote gives him the G-2 title at SHAEF. |
| 2 | wx_confidence transcript | "They give their opinions by telephone, we discuss them…" | "As a rule they give their opinions by telephone, we discuss them…" | OVERSTATED | Pogue: "In most cases, the officers submitted their opinions by telephone" (c020). |
| 3 | intel_assault_area transcript | "a static formation with perhaps half its men non-German" | "a static formation with its non-German elements put as high as half" | OVERSTATED | V Corps estimate: non-German elements "as high as 50 percent" (c042). That is an upper bound, not "perhaps half". |
| 4 | intel_fortitude transcript | "Fictional wireless traffic portrays First Canadian Army…" | "Fictional messages portray First Canadian Army…" | OVERSTATED | Stacey's quote says "sending out fictional messages" (c051). "Wireless" is in the claim's paraphrase but in none of its quotes. |
| 5 | ops_navy transcript | "…given reasonable protection from the air, and I hold to that." | "…given reasonable protection from the air." | UNSUPPORTED | c024 records Ramsay's view on 3 June. No usable claim gives his view on the morning of 5 June. |
| 6 | ops_navy transcript | "Yesterday's postponement cost us something." | "Yesterday's postponement did not go smoothly." | OVERSTATED | The sourced consequences (c027, c009) are a stray convoy and ships needing to refuel, not a loss. The new wording leads into the stray-convoy account that follows. |
| 7 | ops_navy summaryText | "One recall has already been costly; …" | "Force U has been recalled once already; …" | OVERSTATED | Same reason as #6. The recall is sourced (c027); "costly" is not. |
| 8 | decisionGate.choices[wait24].rationale | "One more day of observations would show whether the break is real, and the seventh is the last day the tides serve." | "Wait a day in the hope of a firmer forecast. The seventh is the last day the tides serve." | UNSUPPORTED | No source says another day's observations would settle the break. Stagg's team would not forecast beyond 36 hours or for 8 June (c013, c009). The tide fact (c003) stays. |
| 9 | groundTruth[1].sourceIds | harrison_cca_ch8, omaha_beachhead_ch3 | + eisenhower_report_assault | UNCITED | The "believed" side ("no lower than 3,000 feet") is c014, from Eisenhower's report. |
| 10 | groundTruth[2].sourceIds | omaha_beachhead_ch2, harrison_cca_ch8, eisenhower_report_assault | + stacey_victory_ch4 | UNCITED | "A stray convoy might be found by his radar" is Ramsay's remark quoted by Stacey (c027). |
| 11 | groundTruth[6].believed | "The harbours remain a question mark until a port is taken." | "The artificial harbours remain a question mark." | UNSUPPORTED | c058 supports "big question marks". The link to taking a port belongs to the Cherbourg planning estimates (c059), which were CUT. The "actual" text (c109, c110) is unchanged. |
| 12 | groundTruthMap.corrections[en_reserve].note | "In OKW reserve, as plotted: the 12th SS between Elbeuf and Argentan, Panzer Lehr in the Le Mans-Chartres-Orléans triangle. …" | "Partly as plotted. Both divisions were in OKW reserve: the 12th SS between Elbeuf and Argentan, near the plotted area, but Panzer Lehr further south, in the Le Mans-Chartres-Orléans triangle. …" | OVERSTATED | The plot is the Alençon–Évreux region (c045). Elbeuf–Argentan (c086) overlaps it. The Le Mans–Chartres–Orléans triangle (c087) lies well south of it. The verdict stays AS_PLOTTED because the schema has no "partly" verdict. |
| 13 | groundTruthMap.unplotted[gt_rennes].note | "Two of the three Cotentin division commanders were away for it, and Falley of the 91st was killed…" | "Two of the three Cotentin division commanders, von Schlieben and Falley, were away for it, and Falley was killed…" | UNSUPPORTED (in dossier terms) | c101 names Falley but no usable claim says he commanded the 91st. Harrison ch. VIII, already cited, says so verbatim: "two of the three division commanders, von Schlieben and Generalleutnant Wilhelm Falley (of the 91st Division ), …". I tried to add this as a LOW claim, but the dossier edit was not permitted in this run, so the detail is cut instead. It can be restored once a claim with that quote is added. |

No keyword anchor's trigger term was touched. No node lost its content, and no source became uncited, so `briefing.sources` is unchanged.

## Checked and left as is (judgement calls)

- **wx_forecast, "the forecast we gave you last night still holds"**: Stacey says "the forecast had not changed for the worse" and Harrison says "nothing had changed" (c013).
- **intel_assault_area, 21 Army Group's review "of yesterday"**: the Weekly Neptune Review is dated 4 June (c078, AT_THE_TIME). Harrison calls it a partial warning. The dossier found no evidence of when, or whether, it reached SHAEF G-2 or First Army. The transcript presents it as a review, not as confirmed fact.
- **ops_navy, "it might have been detected by the enemy's radar"**: this is from Ramsay's later report (c027). It stays because it is Ramsay's own judgement of a risk he faced at the time, not hindsight about the enemy.
- **en_91, AS_PLOTTED**: the plot is the centroid of Carentan, St-Sauveur and Valognes (c048). The division actually assembled around La Haye-du-Puits (c084), roughly 15 km away, at the edge of the 15 km zone. The note names La Haye-du-Puits, so the verdict stands.
- **en_21pz, AS_PLOTTED**: "Just south of Caen" (c045) matches Harrison's battalions astride the Orne at Caen and the Forêt de Cinglais (c085).
- **dc_dover** is marked NOTIONAL. The landing craft were real; the site is plotted as a deception site (c075).
- **Editorial note, "0430"**: comes from RMetS, quoted in c013's evidence.

## Notes on the sources

- `check:sources` reports one quote MISSING: c105 ← pogue_supreme_ch10, "The Allies were fortunate … additional reinforcements". On the page the quote is split by the page marker "--182--". The words are there, and c105 remains trusted through its other quotes. Trimming the quote at "reinforcements" would clear the warning. That is a dossier edit, so I left it.
- Unreachable or uncheckable pages (eisenhower_failure_note PDF, extra_nationalww2museum, extra_army, nps_eisenhower_101st) affect only VERIFIED claims that also have FOUND quotes.

## Validation

- `npm run check:sources -- normandy_1944__allied`: 93 live claims, 62 usable, 0 usable but untrusted ✓
- `npm run validate:corpus`: ✓ (6 nodes, 22 map features, 32 sources; casting deterministic)
- `npm run typecheck`: ✓

## Staging and exhibits audit (2026-11-18)

Scope: only what is new since the audit above, namely the 13 reconstruction exhibits, the 3 archival exhibits, the 55 beats (gestures, notes, refs, exhibit and underlay placement), and the editorialNote's new sentences on the period map and photographs. The transcripts, advisors, gate and map features are unchanged and were not re-audited.

Checked: 58 reconstruction lines and cells, 13 reconstruction captions, 3 archival records (title, maker, date, licence, hindsight, image opened), 15 gestures with their notes, the exhibit placement of every beat, and 4 editorialNote statements. That is about 93 items in all. **OK 86 · OVERSTATED 2 · UNSUPPORTED 5 · UNCITED 0 · LEAK 0.**

### Changes

| # | Where | Before | After | Class | Reason |
|---|---|---|---|---|---|
| 1 | staging: doc_forecast_interval caption | "Stagg's words at the 2100 meeting of 4 June" | "… at the evening meeting of 4 June" | UNSUPPORTED | No usable quote gives 2100. Stacey has the meeting at 9:30 p.m. (c061), and c028 says "evening meeting". The TNA page returned 403, so it could not be checked. |
| 2 | staging: doc_forecast_interval line 2 | "4 June, 2100: “Wind speeds …”" | "4 June, evening: “Wind speeds …”" | UNSUPPORTED | Same as #1. The words inside the quotation marks match the TNA transcription exactly. |
| 3 | staging: doc_forecast_teams row 2 | "Met Office: Douglas and Petterssen" | "British: Douglas and Petterssen" | OVERSTATED | The Met Office blog (c021) calls Petterssen "a Norwegian meteorologist also based at Dunstable", not Met Office staff, and calls the method "the British approach". |
| 4 | staging: wx_forecast beats 0 and 9 | s0 showed doc_forecast_interval (no highlight). s9 ("…is for General Strong") showed photo_shaef_commanders | s0 ("Sir, the forecast we gave you…") shows the photograph. s9 shows only the Southwick focus | OVERSTATED (staging) | Strong is not in the photograph (c123 lists Bradley, Ramsay, Tedder, Eisenhower, Montgomery, Leigh-Mallory, Bedell Smith). Showing it on the sentence that names him implied that he was. The forecast sheet still opens at s1 with line 0 highlighted. |
| 5 | exhibits.json: map credit | "U.S. Army Map Service (from Geographical Section, General Staff No. 2738). University of Texas Libraries…" | "U.S. Army Map Service. University of Texas Libraries…" | UNSUPPORTED | The catalogue record (c122, Commons file page re-fetched today) gives "France, Series M561, 1:250,000, U.S. Army Map Service, 1943-". It does not mention GSGS or 2738. |
| 6 | exhibits.json: map caption | "The full sheet's imprint dates this edition 1943." | "The library catalogue dates the series from 1943." | UNSUPPORTED | The imprint (GSGS 2738, 4th edition 1943, AMS 12-43) is read off the margins of the full scan, per georeference/README.md. Those margins are cropped out of the exhibit, and no catalogue text quotes them. |
| 7 | corpus editorialNote | "The period map is the 1943 edition of GSGS sheet 2738 (Cherbourg and Caen, 1:250,000), a public-domain scan…" | "The period map is sheet 3A & 8 (Cherbourg and Caen, 1:250,000) of the U.S. Army Map Service's 1943 France series, a public-domain scan…" | UNSUPPORTED | Same as #5 and #6. The fit figures stay: georeference/README.md gives 13 points with RMS 277 m, a hold-out RMS of 231 m and a worst residual of 537 m, so "about 230 to 280 metres, and more in places" is accurate. |

### Checked and left as is

- **Archival exhibits.** I opened all three images. The map crop (Cotentin to the Seine estuary) has a grid, a compass rose and place names, but no unit plots, annotations or anything later. It is `dated` "1943" and `afterTheFact: false`, which the catalogue's "1943-" and the sheet's own imprint (Dec. 1943) are consistent with. The licence ("public domain in the United States", U.S. DoD work) was confirmed on the Commons page today. TR 1541 shows seven officers in the order the caption gives, dated 1 February 1944. A 24115 shows Phoenix caissons in open water, dated May 1944, by Lt C H Parnall. For both IWM photographs Commons states that the IWM licence for Crown-copyright service photographs "is considered expired 50 years after their creation", so "Crown copyright expired" stands. Neither photograph shows an outcome. Both predate 5 June, so `afterTheFact: false` is right.
- **Quotation marks.** Every quoted string in the reconstructions was compared with the dossier quotes: TNA forecast lines, Harrison "of such a nature…", Stacey "quite impossible…", Met Office "differed widely…", the 21 AGp Neptune Review, Stacey on Fortitude ×2, Eisenhower "a point farther east…", Pogue "therefore a further postponement…", Ruppenthal "still big question marks", Harrison "with great risk…". Each is an exact substring. ‘parked’ keeps the Historic England page's own quotes.
- **Omitted qualifiers.** doc_forecast_interval line 3 drops Harrison's "although there would be considerable cloudiness Tuesday". The transcript and doc_forecast_after cover the clouding over, so I left it. doc_harbours quotes "still big question marks" and leaves out Ruppenthal's hindsight clause, which is correct.
- **Gestures.** Orne→Vire "53-mile sector" (c042). SWEEP en_352→Omaha is a predicted move, stated as a belief in c042. Carentan/St-Sauveur/Valognes (c048). Alençon/Évreux (c045). Calais "the Pas de Calais" and "convoys to be simulated" (c051, c053). Dover "landing craft moored" (c075). Selsey "farther east than originally proposed" (c074). Force U "sailed Saturday; recalled" (c027). St Catherine's Point→Weymouth Bay "25 miles south at 0900" (c027, comnaveu quote names St Catherine's Point). Selsey→Dungeness "caissons parked" (c073). Mulberry B→A (c072). All are AT_THE_TIME. None reveals the 352d on the coast, the 91st at La Haye-du-Puits, or the reserves' true positions.
- **Underlay.** The 1943 map sits under intel_assault_area except s6, where Alençon and Évreux lie off the sheet. It shows only topography, so it leaks nothing.
- **Exhibit sourceIds.** Every reconstruction cites a source of each claim it rests on, and every archival exhibit cites its Commons record. All are in `briefing.sources` (now 40).

### Uncertain

- **Edition and GSGS number.** That the sheet is the 1943 edition of GSGS 2738 rests only on the imprint in the margins of the free full-resolution scan (UT Libraries / Commons), which is visible on the image but not in any catalogue text, so it has been taken out of the displayed text. To restore it, add a dossier claim whose evidence is the imprint text, with a source pointing at the full scan. `check:sources` cannot verify text inside an image, so that would need a policy decision. The exhibit id and file name still contain "gsgs-2738". They are not displayed.
- The meeting time of 2100 may well be in the CAB 106/976 transcription on the TNA page, which refused automated fetches (403). If it is, it can be quoted and restored.

### Validation

- `npm run stage -- normandy_1944__allied`: 55 beats on 6 of 6 nodes, 16 exhibits (3 archival) ✓
- `npm run validate:corpus`: ✓ (6 nodes, 22 map features, 40 sources; casting deterministic)
- `npm run typecheck`: ✓

Follow-up (2026-11-18): the user allowed text printed on archive images as evidence (`printedOn`, must be VERIFIED). New claim c126 quotes the sheet's imprint and passed verification 3-0 (verify/batch-9). Restored: map caption "The sheet is printed as Geographical Section, General Staff, No. 2738, 4th Edition 1943, revised from survey photographs at the Ordnance Survey in 1943."; editorialNote "the 1943 fourth edition of GSGS 2738 as printed by the U.S. Army Map Service".
