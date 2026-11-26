# Research report: normandy_1944__allied

**Decision moment:** Southwick House near Portsmouth, 0400 on Monday 5 June 1944. Eisenhower confirms or postpones the assault for Tuesday 6 June. The time follows Eisenhower's own report; the sources range from shortly after midnight to 0430, as the editorial note says.

**Advisors:**
- Group Captain J. M. Stagg (weather)
- Major-General K. W. D. Strong (intelligence)
- Admiral Sir Bertram Ramsay (operations)
- Lieutenant-General Sir Humfrey Gale (supply)

Strong and Gale are recorded among those at the 4 June evening meeting, but none of their words are recorded. What they say is drawn from the estimates of their branches, and the editorial note says so. Ramsay replaces the earlier, invented supply-led framing of the naval argument: his own words to the commanders are recorded.

## Pipeline

| Phase | Result |
|---|---|
| Scouting | 5 agents; 116 claims from 45 sources (all free online, mostly official histories via HyperWar) |
| Quote check | about 250 quoted passages; 11 initial misses, all checker bugs (HTML entities, Windows-1252 pages, small caps, page markers), all fixed in `scripts/check-sources.ts` |
| Dossier review | duplicates merged; 23 LOW claims; 41 HIGH claims sent to verification |
| Verification, round 1 | 18 agents: 27 VERIFIED, 14 REFUTED (all overstatements) |
| Verification, round 2 | 6 agents on 12 reworded claims: 10 VERIFIED, 2 refuted again and CUT |
| Briefing | 6 reports, 22 map features, 7 ground-truth items, ground-truth map with 4 corrections and 2 never-plotted entries, 32 cited sources |
| Independent fact-check | 195 statements: 182 OK, 6 overstated, 2 uncited, 5 unsupported, 0 hindsight leaks; 13 fixes (see `fact-check.md`) |

The final dossier has 93 live claims, 62 of them usable (quote found, and verified if HIGH).

## What changed from the original (memory-written) briefing

- **Time:** 0415 became 0400. No free source gives 0415.
- **Advisors:** Ramsay added as the operations voice; Strong's and Gale's words are now disclosed as drawn from estimates.
- **Weather plots:** removed. No source locates the cold front, the clearing air or the rain belt, so the weather map now shows only the forecasting centres (Dunstable and Bushy Park).
- **Convoy routes and Area Z:** removed. No source gives coordinates; the departure ports are plotted instead.
- **Fortitude:** Patton is no longer named, because no free source opened names him as notional FUSAG commander. The 2:1 battery bombing ratio is kept but scoped to coastal batteries.
- **German alertness:** "Nothing suggests a heightened alert" is removed as unsourced. The Allied belief is now the verified 1,500-sortie estimate.
- **Panzer reserves:** "release rests with the High Command" is removed. No source shows the Allies believed that.
- **German forecasting:** removed from Stagg's report as an Allied belief. It appears only as hindsight, in the debrief.
- **Mulberry:** the tonnage targets and the D+14 harbour date are replaced by the verified D+14 to D+21 slip and the "question marks". The Cherbourg capture date is cut (c059).
- **Casualties:** the old ~10,000 casualty figure is replaced by the National D-Day Memorial Foundation's 4,436 dead. No free source gave a verified total of casualties.
- **Rommel:** the 4 June departure and an exact return time are removed. Kept: at home in Herrlingen, his wife's birthday, back at La Roche-Guyon during 6 June.
- **The gale:** "worst June gale in decades" is now Stagg's own words: "the worst Channel weather for 20 years".

## Notable cuts (popularly repeated, not confirmable from free online sources)

- the 0415 meeting time
- Eisenhower's "OK, let's go" wording
- Patton as notional commander
- Rommel's exact return time
- about 10,000 D-Day casualties
- the cold front's position
- Area Z's coordinates
- German forecasters' lack of Atlantic data as something the Allies knew at the time
- Strong's and Gale's actual words

## Caveats

- **Coordinates:** modern positions (OpenStreetMap / Nominatim) of places the sources name; see `gazetteer.md`.
- **Panzer reserve zone:** drawn as one zone (Alençon–Évreux, the Allied picture). The correction note says Panzer Lehr was actually further south; the schema has no "partly as plotted" verdict.
- **Falley:** the fact-checker cut "Falley of the 91st" from the Rennes note. The supporting Harrison sentence is on a page already cited, but adding a dossier claim was blocked in the fact-checker's session.
- **Skin:** `wwii-plotting-room` (correct era; no placeholder).
- **Truth map:** some labels overlap at debrief zoom (cosmetic, skin).
