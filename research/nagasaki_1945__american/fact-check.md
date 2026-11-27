# Fact-check: nagasaki_1945__american

Independent audit, 26 November 2026, with the fact-check-briefing skill. Fixes were made in `spec.py`, `make_staging.py`, `make_replay.py`, `exhibits.json` (and the side copy `exhibits-maps.json`), followed by `build.py`, `make_staging.py`, `make_replay.py` and `npm run stage`. The corpus file was not edited by hand. No claim's status, risk or source kind was changed. One LOW claim was added (c3021, below).

## Counts

About 330 atomic statements were checked: notice, 53 transcript sentences, summaries, titles, crosshair labels, 8 plots, 10 reconstructions, 4 weather pictures, 18 archival exhibits, 4 portraits and the flag, gate (prompt, 3 choices, outcome, 7 ground-truth items, 2 corrections, 4 reveals), editorial note, and the 34 replay shots (text, clock, words, advice, caveat, exhibit, rings, tally).

- OK: about 290
- OVERSTATED: 19 (reworded)
- UNCITED: 3 (claims added to the element)
- LEAK: 0 before the gate (the transcripts keep to what the crew saw, were briefed on or had aboard; the Soviet declaration, the Tinian "aborted" message and Farrell are kept out, as they should be)
- UNSUPPORTED: 10 (cut: 8 rest only on unverified HIGH claims, 2 had no claim at all)

## Changes

| Where | Before | After | Why |
|---|---|---|---|
| setting.localTime | "About 10:30 Japanese time (11:30 by the Tinian clock the log keeps)" | "about 10:30 Japanese time (11:30 on Tinian, an hour ahead)" | That the log keeps Tinian time is the project's inference (c715; no source labels the log); capital "About" read badly in the header |
| intel_kokura crosshair | "Kokura Arsenal (aiming point)" | "Kokura: the arsenal" | The point is Kokura Castle (OSM); no source places the aiming point there |
| ops_kokura s.5 | "After the first pass I suggested we come round…" | unchanged, now cited to new LOW claim c3021 | c553's quotes did not hold Ashworth's suggestion; his own words are in Coster-Mullen's speech (checked in `texts/`) |
| ops_weapon s.2 | "green safing plugs were changed for the red arming plugs" | "the green plugs were changed for red" | The log says "Changed green plugs to red"; "safing" and "arming" were added |
| ops_weapon s.10 | "The three strike aircraft are keeping radio silence" | "We are keeping radio silence, as the briefing ordered the three strike aircraft to do." | Only two aircraft were together; the third was missing |
| zone_kokura label | "Kokura: the arsenal, primary" | "Kokura: primary" | Overprinted "Flak reported" (orchestrator's note) |
| zone_ap_summary / zone_ap_field labels | "Planning summary: east of harbour" / "Field order: Steel and Arms Works" | "Planning summary" / "Field order" | Overprinted "Nagasaki Harbour"; re-shot, now clear |
| route_nagasaki | plotted on every report | removed | It showed on all five reports; the SPAN gesture on intel_nagasaki s.2 already draws the 95 miles |
| log_fuel, ops_weapon default view | (33.3, 130.4, zoom 1.2/1.0) | (33.3, 130.6, zoom 0.9) | Kokura lay under the exhibit tray; re-shot, now clear |
| Gate, nagasaki rationale | "Nagasaki lies on the way to Okinawa" | "in the same general direction as Okinawa" | c3011's wording |
| Gate, kokura_again rationale | "The Steel and Arms Works at Nagasaki has its own weather, and nobody has seen it since 08:00." | "Nagasaki's weather was last reported at about 08:00, with increasing cloudiness forecast." (c615 added) | Glue and an unsourced negative |
| Gate, kokura_again outcome; groundTruth 1; correction zone_kokura | "Groves wrote that what hid Kokura / the cause was never determined" | "why Kokura was not as the weather plane had reported was never determined" | Groves's sentence is about the difference between the weather plane's view and the bombardier's, not the cause of the haze |
| Gate, break_off outcome | "No record shows…" / "no record shows that this reached the crew" | "No account found shows…" / "no record was found that…" | Unsourced negatives stated as fact; c267 says "no record found" |
| historicalOutcome | "The official history has Sweeney deciding after consulting Beahan and Ashworth" | "has Sweeney consulting Beahan and Ashworth and the three deciding together" | Craven and Cate: "They decided" |
| groundTruth 1 | Ashworth "said it was haze and smoke from the raid on Yawata" | "haze and smoke, apparently from the raid on Yawata" | His word "apparently" |
| editorialNote | flight log "survives only as printed in the Army's history" | "as Vincent Jones's Army history prints it and the White Sands museum reproduces it" | Unsourced negative; Wellerstein cites the log in Ramsey's "History of Project A" too |
| editorialNote | "not recorded online" | "were not found online" | Unsourced negative |
| editorialNote | (missing) | discloses that Olivi reports Kuharek's figure (White Sands, no source named) and Gallagher's warning; that Olivi's 7/10 is his flight diary via Wellerstein and Coster-Mullen with no time given; that Ashworth's suggestion is his own later account | Wrong-mouth disclosure |
| editorialNote | AMS sheet "was printed in August 1945" | belongs to a 1945 to 1946 series whose sheet date was not verified | x_m04 is HIGH and unverified (printedOn) |
| exhibit map_ams_nagasaki_1945 | caption with the compilation dates, the 8-45 imprint and the margin wording; dated "compiled 1945… printed 8-45" | caption names only the series; dated "1945 to 1946 series" | x_m03, x_m04, x_m05 are HIGH printedOn claims, unverified |
| exhibit map_ussbs… | "Its legend separates structural damage by fire only…" | cut | Wording of a printed legend needs a verified printedOn claim; there is none |
| table_fuel | Gallagher: "only one more pass" in quotation marks | "could only make one more pass" | The quotation marks did not enclose his exact words |
| note_crew heading | "Bockscar, crew C-15 and passengers" | "Stations aboard Bockscar" | "passengers" unsourced |
| intel_kokura beat 5 | earlier label "the next run" | "we went in again" | An earlier label must use the sentence's words |
| Replay shot 1 | "ninety-five miles to the south-west" | "about ninety-five miles…" | 95 (south, AHF) and 97 (south-west, Correll) spliced |
| Replay, city that morning | AMS plan "drawn from air photographs of 1944 and early 1945" | "from the Army Map Service's city plans of 1945 and 1946; it shows the city before the bomb" | x_m03 unverified; the sheet shows no damage (opened) |
| Replay, the run | "the run-in was made by radar" | "almost entirely by radar" | Craven and Cate: 90 per cent |
| Replay, release shot | clock 10:58, with zero at 10:58 "the bomb's release", so the 11:02 shot read "4 minutes after the bomb's release" | no clock on the release shot; zero is 11:02, "the burst"; c738 added | The screen implied a four-minute fall; the four minutes are a disagreement of sources |
| Replay, burst | "the two great Mitsubishi works"; caveat "AtomicArchive 1,840"; "21 kilotons" | "great" cut; 1,840 cut; "21 thousand tons of TNT"; c879, c3009 added | Embroidery; c664/c756 unverified; speech convention |
| Replay, within a kilometre | caveat "Yoshitomi's distance from the hypocentre is not given in his account" | cut | False: the claim's locator records his own "only one kilometer" |
| Replay, prison | caveat "at least forty-six of them Chinese or Korean"; "the others fled to the hills" | cut; "Kosuge says prisoners from the camp were among those who fled to the hills" | c689 unverified; Kosuge says some fled |
| Replay, shock waves | caveat "Correll has Sweeney turn hard left…, Olivi … dive to the right" | cut | c669 unverified |
| Replay, council | "In the night the Soviet Union had declared war"; caveat "AHF has the council at 11:00 Tokyo time" | "Early that morning news had come that the Soviet Union had declared war"; 11:00 cut | c488's wording; c769 unverified |
| Replay, Okinawa landing | "It landed at about 14:00", clock 14:00 Japanese time | "It landed early that afternoon", clock 12:51 (the log's 13:51 converted like its other entries), c715 added | Nothing gives the official history's 1400 a clock; labelling it Japanese time contradicted the project's own conversion of the log |
| Replay, relief train | "one and a half kilometres" | "less than one and a half kilometres" | Kosuge: 1.4 km |
| Replay, Omura | "the first relief train reached Omura" at 20:00 | "at Omura station, the first wounded from the first relief train were moved onto military trucks" | Kosuge times the transfer, not the arrival |
| Replay, Tinian | caveat "Correll… has the call as 'Has Sweeney aborted?'" | "received on Tinian as 'Sweeney aborted'"; Bulletin "Is Bockscar down?" | c545/c643 unverified; c3010 has the rest |
| Replay, 03:00 | "He agreed with the foreign minister: accept." | "…accept, provided the Emperor's position was unchanged." (c492 added); caveat on Takeshita's diary cut | Overstated; c498 unverified |
| Replay, Instrument of Surrender | "Aboard her…" | unchanged, x_photo_macarthur_signs_2sep added | Only the MacArthur record says "on the USS MISSOURI" |
| Replay, the dead | "Counts of the dead by the end of 1945 run…"; tally "probably about 70,000" | "Counts and estimates of the dead run…"; "probably approaching 70,000" | The official figures and the Survey's are not end-of-1945 counts; DOE's word |
| Replay, burnt-area caveat | "the areas its legend gives as structural damage by fire" | "the areas the tracer read off its legend as…, (a reading of the printed sheet not yet checked by verifiers)" | Legend wording is unverified (see below) |
| Replay result | "Japan surrendered on 15 August" | "on 15 August Japan's surrender was broadcast" | Formal surrender 2 September |

## Checked and left alone

- Every `words` quotation matches its claim's quote character for character (scripted), with speaker, place and source; both `advice` lines are verbatim from their nodes and both verdicts (BORNE_OUT) hold.
- Ring distances and wording (1/2 mile, 6,500 ft, 1 1/2 miles, 10,000 ft; average radius about 1 mile) match c865, c869, c871, c879, in the report's units.
- Gate: the dispute over who decided stays a dispute, each account its author's (Craven and Cate, Gallagher, Spitzer, Earns from Olivi, Tibbets). Death figures stay separate and attributed.
- Words of the radio silence order, Barnes's two reversed switches, the 7/10 strike message and Olivi's flight diary were confirmed on the cached pages; the conference "over the mountains" on Gallagher's transcript.
- Portraits: Olivi's crop is the third man standing from the left, as the NARA caption names him (image opened). The 48-star flag was in use.
- Tone: the project's voice says killed, died, burned; recorded words are quoted; no verdict on the bombing; the surrender's cause is given as Survey, Toyoda, Hasegawa against Asada and Frank. Nothing softened, and no embroidery left that I found ("great" Mitsubishi works and "safing/arming" plugs were the only additions).

## Restorable by verification

- x_m03, x_m04, x_m05: the AMS sheet's compilation dates, 8-45 imprint and margin wording (printedOn; voters must open the image).
- A new printedOn claim for the Survey map's legend ("Structural damage by fire only / by fire and blast / by blast only"), which I read on the image but cannot verify alone; it would restore the caption sentence and firm up the burnt-area caveat.
- c664 / c756: burst height 1,840 ft (AtomicArchive / Bradbury and Blakeslee).
- c669: Correll's left turn and Olivi's dive to the right.
- c769: the council at 11:00 Tokyo time (AHF).
- c498: only Takeshita's diary has the Emperor citing the bomb.
- c545 / c643: "Has Sweeney aborted?"
- c689: forty-six of the eighty-one prison inmates Chinese or Korean.

## Not done, plainly

- Only the re-shot sentences (intel_nagasaki 5, log_fuel 7, ops_kokura 5) and replay shots 4, 5 and 16 were re-photographed; other frames are from the author's run and predate these text changes (the beats themselves are unchanged apart from one earlier label).
- The photograph "The B-29 crew of the Nagasaki mission, photographed 11 August 1945" shows desert mountains behind the aircraft, which does not look like Tinian; its date is the Commons description's (and printed on the print). I left the caption, which quotes the record, but the date may be wrong; worth a look by the archive agent.
- Not every replay frame and contact sheet was opened; I opened the gate/truth sheet, the city plan, the Survey map, the crew group, the 11 August crew photograph, the Fat Man photograph and the ruined church.
- `validate:corpus` fails on `hiroshima_1945__american.json`, `manifest.json` (sides for hiroshima) and `portraits-to-generate.md`, none of them this briefing's files; this briefing validates. `typecheck` passes. `check:sources` passes.

## Depth after the audit

```
transcript words 787 (median 871); words per node 152 LOW; feature kinds 2 LOW (route removed);
beats 53; exhibits on 92% of beats; archival 16 + 2 maps; reconstructions 10; weather 4;
ground truth 7; corrections 2; reveals 4. MISSING: nothing.
LOOK AT: no SIGNAL beat; LOW words per node and feature kinds.
```
