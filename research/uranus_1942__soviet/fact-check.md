# Fact-check: uranus_1942__soviet

Checked against dossier.json (342 claims), the verify votes, the cached Zhukov (English), Chuikov, Krylov, Samsonov texts, the 62 beats, 15 exhibits, the weather picture, the gate and the editorial note. Screenshots in .shots/ were looked at for the wire, ice, cipher, moves, photograph and weather beats. Fixes were made in spec.py, staging.json, exhibits.json, dossier.json (one LOW claim, c342), then build.py, `npm run stage`, `validate:corpus`, `typecheck` and `check:sources` were run and pass. The editorial note is 443 words (limit 450).

## Sensitive points tested

| Point | Result |
|---|---|
| Chuikov's appeal of 29 Oct refused/unanswered | Nowhere said or implied. The note says only "No reply ... was found in the published documents consulted". But two spots implied an answer: the summary "It got the 45th Division" and "That same day the front sent the 45th". Reworded to Yeremenko's date, passive, no "same day". |
| "neither units nor tanks" not a complaint | Kept with "'this is understandable'" and now "he names no request and no refusal" (c193 locator) in the reinforce outcome and the last groundTruth item. The unverified half (c192/c083, "refused almost nothing") stays out. Without it the wording is fair. Chuikov's passage is about the days of the Lyudnikov link-up and Mamayev Kurgan tasks; the briefing says only "before the counter-offensive", as c193 does. |
| Cipher of 26 Oct (tank corps withdrawn without combat equipment) | Correct in transcript, table and caption: withdrawn to the Saratov-Tatishchevo camp as Stavka reserve, to be brought to establishment by 25 Nov. No "for the offensive" or "hoarded" anywhere (grep). Summary now says "without combat equipment, to refit". |
| Start dates | ops_plan (Vasilevsky: 19-20 / 20) and log_ready (Zhukov: 19 / 24 hours later) each in its own mouth; no blend. doc_plan caption named Zhukov as a source though it carries only Vasilevsky's dates: fixed. |
| Nothing after 13 Nov before the gate | Clean except the Don thin-ice sentence (below). Volsky, 14-18 Nov summaries, Yeremenko's cipher of 16 Nov, fog of the 19th, 85-90,000 are all in the gate only. |
| City reports vs Moscow | The note's disclosure covered only "days from 11 November"; transcripts also use the 4 Nov summary (Krylov) and the 2 Nov order. Note now says "from 4 November" and adds Yeremenko, and discloses that Samsonov and Pryamitsyn supply details the memoirs lack. |
| Ice dates | ops_city spliced Krylov's 7 Nov with Chuikov's "start of a heavy ice run" unattributed. Each now attributed in the transcript and summary. Paper doc_ice already attributed. Gate groundTruth correctly says one Chuikov book gives 12-19 Nov, another 12 Nov-19 Dec. |
| Konstantinov / Vasilyev | Konstantinov is in verified c019. "Vasilyev" rested only on unverified c021/c280. I read the printed page (Zhukov vol. 2, p. 119: footnote "Stalin's code name.- Ed.") and added LOW claim c342 with that verbatim footnote (check:sources: FOUND). |
| SIGNAL ends | REMOVED both envelopes (log_ready[0], log_air[0]). Zhukov's place on 11 Nov evening and where Stalin's reply reached him are not stated (he was at 57th Army HQ, Tatyanovka, on the 10th; the wire's origin is not given), and the zone_lakes end implied a place no source gives. The unused "moscow" place was dropped. |
| Weather | Picture is FORECAST, title/frames match c262 (2 Oct; drizzle early Nov; sharp frost -6 to -10 C by end of first ten days). Drizzle extent modest (90 km round Stalingrad). The second frame draws nothing and is labelled with the frost; honest because the note and the paper say frost is not drawn and the picture is a reconstruction. Transcript now says "By Pryamitsyn's account". |
| Photograph | Open image: two men and soldiers, no outcome. dated "November 1942", afterTheFact true, CC BY 4.0. Caption now says no day is given, it may be later than 13 Nov, tied to no event, shown only to put faces to names. It is still on the sentence about Chuikov's Military Council (members Chuikov and Gurov). Left there since no sentence in that node is event-free; see "could not resolve". |
| Options not weighed | Disclosed in the note; both outcomes end "unknowable". Reinforce outcome and postpone outcome checked item by item. |
| Operation Mars | Only "a diversionary operation on the Kalinin and Western Fronts" (c029). |
| Authorship | Attributed in the note (Zhukov/Vasilevsky, U.S. Army history, Yeremenko). |

## Problems found and fixes

1. ops_appeal "That same day the front sent the 45th Rifle Division" (c085 says "was directed", no sender; "same day" glued to the appeal). Now "Yeremenko writes that the 45th ... was directed to the Red October works on the twenty-ninth." Summary and tab_moves row ("Stalingrad Front" as order-giver was unsourced) fixed: "Directed (Yeremenko; who ordered it is not given)".
2. ops_appeal "ordered men and ammunition across first" (c122 says the council "demanded" it, and that the army deliberately accepted hunger and cold rather than lack of ammunition, which gives the food ordering its meaning). Now attributed to Chuikov, "required", with the accepted-hunger clause (read in the page).
3. log_ready "We had first planned for the ninth and tenth" was Pryamitsyn's (c320), not Zhukov's. Attributed ("Pryamitsyn's later study says"); same in the postpone rationale.
4. log_ready "short of shells for Uranus": the wire says "Uran". Fixed with its anchor.
5. log_ready paper: "no transport, no horses" replaced by the wire's "transport and horses not yet arrived".
6. log_air "The Don is already covered with thin ice" (c324): Samsonov quotes the 21st Army's later operation description "by the start of the operation" (19 Nov); it cannot be dated before the meeting. Sentence, its beat (log_air[6]) and paper line CUT; paper highlights renumbered. c324 is not restorable by verification, only by a source dating it to 13 Nov or earlier.
7. log_air forecast and Yeremenko's ferry shortage were in Zhukov's mouth unattributed; now "By Pryamitsyn's account" / "By Yeremenko's account". log_air summary said "without proper air support" and "may be suspended": reworded to the cable's conditions.
8. ops_city summary "Ice has run since the 7th" blended two memoirs; fixed (see table).
9. Gate: launch rationale stated "The concentration is finishing with very small deviations" as fact and against Zhukov's "not ready on schedule": now "Vasilevsky writes that the report said". "reported that the ice run had cut the main crossing": the 14 Nov summary says communication was cut at crossing "62"; "main" cut. "Stalin approved" overstated (both memoirs say the plan was approved; Zhukov: after discussion, with GKO/Politburo members present): now "The plan and the dates were approved." Rokossovsky's 80-85,000 now carries his "perhaps only the part facing the Don Front". Volsky note said he "asked for the attack to be postponed": now "by Vasilevsky's paraphrase ... doomed ... checked, postponed or perhaps abandoned".
10. Editorial note: Voronov "called to Moscow only on the 17th" overstated (c072 says only that he was summoned on the 17th); reworded. Cipher "addressed to him" now "addressed to the Chief of the General Staff". Trimmed elsewhere to stay under 450.
11. doc_plan caption named Zhukov though its lines are Vasilevsky's: fixed.
12. log_ready[3] focused zone_lakes on the antifreeze sentence (paired a Stalingrad Front need with the 51st Army's lake area): focus removed.

## Checked and left as is

- All ops_plan, ops_enemy lines match their verified claims (Samsonov supplies the army-level axes of c145-c148; the facts are the plan's, disclosed in the note). Ranks, posts and ages (Vasilevsky 47, Zhukov 45 on 13 Nov; born 30 Sep 1895 and 1 Dec 1896) are right.
- The 26 and 29 Oct orders: the 29 Oct artillery order (cipher 5255, signed Bokov) is dated the 29th; "without combat materiel" is in the cipher's point 2 (all three verifier votes read it).
- doc_wire_konstantinov and doc_wire_vasilyev lines match the printed text (read in cache), including "To Comrade Konstantinov".
- Portraits (Stalin, Vasilevsky, Zhukov, USSR 1936 flag) exist; not edited. Dates and identification notes look consistent; not examined in depth.

## Could not resolve

- The skin prints "made after this night" for any afterTheFact exhibit; for a photograph dated only to November 1942 that is stronger than the data (it may predate the 13th). The data and caption are correct; the skin wording is outside this briefing's files.
- The photograph is paired with the Military Council sentence, which is an event; all other sentences of ops_appeal are tied to the cipher or orders. The caption disclaims the tie.
- zone_germans is CONFIRMED while zone_rom3 is PROBABLE; both are Soviet beliefs from c053/c056. Left.
- c083 / c192 (Chuikov: the Stavka and the front "refused almost nothing") not used.

## Restorable by verification (unverified HIGH claims, not used)

c021 and c280 (the "Vasilyev" signature; superseded by LOW claim c342, so no longer needed), c192 and c083 (Chuikov: Stavka and front refused almost nothing in the defensive fighting; would give the "neither units nor tanks" sentence its context), c263 (Pryamitsyn's reason for the move from 9-10 Nov; a duplicate of verified c320).

## Addendum, 2026-11-19

c192 (and c083) passed 3-0 verification. Restored Chuikov's two statements side by side, in his order and attributed, in the "reinforce" outcome and the last ground-truth item (c192 added to both elements' claims): in the defensive battles the Stavka and the front refused his army almost nothing; before the counter-offensive, "this is understandable", it got neither units nor tanks and limited ammunition. Both gate-only (nothing before the gate changed, no sentence count changed); the editorial note was not touched. Remove c192/c083 from "restorable" above.
