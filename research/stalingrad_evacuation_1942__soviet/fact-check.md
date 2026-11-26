# Fact-check: stalingrad_evacuation_1942__soviet

Checked against research/stalingrad_evacuation_1942__soviet/dossier.json (80 claims used, all usable), the memoir and history pages re-read through `npm run -s fetch` (Yeremenko ch. V, Vasilevsky ch. "Between the Don and the Volga", Samsonov ch. 3, Stelnik 2025, the CDNIVO resolution extracts), the verifier votes in verify/, and the screenshots in .shots/. Fixes were made in spec.py and staging.json only; then build.py, `npm run stage`, `validate:corpus` (this briefing passes; the only failure in the run is uranus_1942__soviet, not ours) and `typecheck` (clean).

## Sensitive points tested

- **Decision rests on Yeremenko alone, words "approximately" Stalin's.** Held. Gate: "By Yeremenko's account, the only one found... He gives the reply only 'approximately'"; the editorial note opens with it; c105 text and the memoir ("приблизительно так") agree. Nothing presents it as documented. Added to the debrief (c132, already verified): Stelnik dates "Stalingrad will not be surrendered" to a night call of 20 July and says it was wrongly moved to late August. The editorial note already carries Stelnik's remark that Yeremenko "forgets his own part" (c202).
- **No ban on evacuating civilians asserted.** Held. "forbade ... them" in the gate refers to enterprises (memoir: "подготовку к взрыву предприятий и их эвакуацию"). The debrief gives the 15 August bureau resolution, No. 404-a of 24 August (women and children), Stelnik's dates (organised 26 August; 2 September) and calls the ban a legend. Editorial says so.
- **"Small forces" radiogram.** Noon on 23 August in Yeremenko, early 24th in Vasilevsky: transcript is Yeremenko's mouth (noon), ground truth and editorial give both. Paper heading now reads "dated 23 August by Yeremenko".
- **Air raid hour and counts.** Transcript has no hour; ground truth gives 18:00 (Yeremenko) vs 16:18 Moscow time (Samsonov), 2,000+ sorties vs 1,600 sorties / 1,000 tons (popular, possibly six days), 1,000 tons (Ziemke and Bauer). All attributed. Beat label "18:00" was unattributed on screen; now "18:00, by Yeremenko".
- **Civilian dead.** Samsonov "hundreds", resolution 1,017 (24-27 Aug, Naked Science), 1,815 in six days (WarHistory), ~40,000 (History Today), Krivosheyev "no accurate data". All attributed.
- **After the moment.** No transcript, node summary, feature, beat or paper before the gate carries anything from 24 August or later. Samofalovka group and the tank corps strike are Vasilevsky's "tonight / in the morning" plans.
- **Reconstructed papers.** Captions now all say translated from the Russian and that they are not an archive copy (see fixes 5-7).
- **"1st Penal Battalion" at Kotluban.** FAULT, fixed (fix 8).

## Problems found and fixes applied

1. **Wrong mouth (ops_cut): "Dozens of his tanks stand one to one and a half kilometres from its shops."** c209 is Samsonov's later narrative, not Yeremenko's report (the memoir's report says only that the attackers began shelling the Tractor Factory; Vasilevsky's 1.5-2 km is undated). Sentence cut, its beat removed, paper line removed; the gate rationale now says "Samsonov writes that German tanks stood...". c209 stays in the gate claims.
2. **Two sources spliced / wrong mouth (ops_cut): "His tanks reached the Volga ... at Latoshinka, Akatovka and Rynok."** Akatovka and the 16:00 frame are Samsonov's; Yeremenko says "forward units of the wedge ... Latashanka, Rynok". Now "His forward units reached the Volga on the stretch from Latashanka to Rynok". Beat note changed to match.
3. **"I signed the front's report"**: memoir says "мы подписали". Now "we signed".
4. **The "midnight report" paper mixed the report with Yeremenko's morning narrative** (564 km siding, 8 km corridor, 62nd Army cut off are not in the two paragraphs the memoir gives as the report; c147 "the same report" covers only the outskirts, the shelling and two railways). Paper retitled "The front's report and the day's picture", each line marked Report or (Yeremenko), Samsonov line dropped, shortened so it fits the tray (screenshot re-taken).
5. **Captions missing "translated" (tab_day_log, doc_works, doc_axes)**: added.
6. **doc_vasilevsky_report put "Stalingrad will remain in our hands" in quotation marks.** Samsonov gives it in indirect speech (c217). Quotes removed, lines marked "Samsonov's summary", title and caption say it is not the text of the report. The first three lines are his own memoir account of the link, now labelled so.
7. **Chuyanov (log_factories): "sent to the front every working tank"** and "With them go...": resolution 403-a ORDERED it (c026), the extract says nothing of it being done. Now "ordered ... sent" and "It ordered ... to go with them". Node summary likewise ("has ordered").
8. **"1st Penal Battalion" label at Kotluban (site_kotluban, c079).** The order of 1 August says the battalion was to be formed by 3 August at Kotluban; no claim says it existed on 23-24 August, and the label sat on the Samofalovka counter-attack beat (screenshot intel_line-08), implying it was part of the strike. Feature relabelled "Kotluban" (claims c079 + c072); the Order 227 beat note reads "1st front penal battalion, ordered at Kotluban".
9. **Stale position shown as present: "Two tank columns" (09:00 sighting) stayed on the overlay in other nodes.** Label now "Two tank columns, about 09:00".
10. **False pairings in beats.** (a) ops_day beat 3 pointed at the "Two tank columns" feature for the crushed 87th Division regiment and 35th Guards flank: no claim says the columns were what crushed them; gesture removed, paper line stays. (b) ops_cut and log_factories "evacuate some, mine others?" pointed at all three works; the memoir names no enterprise besides the Tractor Factory call. Gestures removed, the paper "question raised after midnight" carries the beat.
11. **Wrong mouth (intel_line): "we already had data that the enemy had massed strike groups..."** is Samsonov's statement about the command (c223). Now "the Soviet command already had data".
12. **node summary log_factories: "a tank programme run from Moscow"** overstated c126 (Stelnik: factories in effect run from Moscow, deputy commissars at the plants). Reworded.
13. **Gate/editorial: "as Samsonov quotes it" says nothing of factories.** Samsonov summarises, he does not quote the report; reworded "Samsonov's summary of Vasilevsky's report... says nothing of factories".
14. **Gate choice 2 outcome: "In part it happened anyway."** Glue between Yeremenko's account and Vasilevsky's; sentence cut, the two sourced statements remain.
15. **Editorial note (446 words, limit 450).** Added: Vasilevsky puts Chuyanov and Malyshev at the Tractor Factory, not the command post (c055 / Vasilevsky p. 215-216); no source has Vasilevsky reciting Order 227; ages counted from birth years. Shortened elsewhere. "Hours differ" replaces "Hours stay in their authors' words".

## Checked and found OK

Ages (Yeremenko 49, Chuyanov 37, Vasilevsky 46), ranks and posts (c049, c258-c276); Order 227 passages and the 1 August front order (c001-c009, c079-c081; paper quotes match the Russian); NKVD figures (c086, c087; the 193 are not said to be all under special departments); 33,000 workers, six crossings, 15 August unloading (c124-c127, c229); Malyshev's telephone call, Feklenko, the floating bridge and "Then" ordering (memoir sequence: call, bridge, then the 18:00 raid); gate claims c027, c029 (issuer dispute disclosed), c156, c197, c213, c212; 300,000 and 250,000 figures attributed; Krivosheyev quote; Chuyanov = "секретарь обкома" of the memoir (named at 21:00 as arriving at the command post); 403-a content including "Mechetka" and "within two hours" (applies to the battalions, not the tanks; paper line is general and acceptable).

## Not resolved / for the author

- `gt_4pz` ("Fourth Panzer Army, Abganerovo", debrief only) takes its coordinate from c151, which is HIGH and only SOURCED; its note rests on c152/c153 (verified), and c152 puts the army *north of* the station. Not a stated fact, but the dot sits on the station. If a verified coordinate claim is wanted: **c151**.
- intel_line beat 6: the Plodovitoye sweep runs off the bottom of the land basemap (screenshot intel_line-06). Cosmetic.
- Beats whose `earlier` label is not the sentence's own words (ops_day beats 4-5 "23 August", beat 8 now "18:00, by Yeremenko"): the date/hour is sourced; left.
- ops_day beat 6 points Feklenko's tank training centre at the Tractor Factory site; the claim says he decided to defend "the plant", not where the centre stood. Left.
- Portraits and flag: none present yet (0 of 4); not checked.
- Open question for the author: Vasilevsky's memoir says the morning of 23 August found him with 62nd Army and that Chuyanov was at the factory, so the midnight call scene is Yeremenko's version only; the editorial note now says so.

## Restorable by verification

No statement was cut for lack of a verified HIGH claim. Only claim touched: **c151** (HIGH, SOURCED) for the Abganerovo coordinate above.
