# Fact-check: poland_1939__german

Checked against research/poland_1939__german/dossier.json and the live text of DGFP D VII (Halder, Appendix I, archive.org _djvu.txt), Kennedy (HyperWar), Mussolini's 25 Aug letter (Avalon), Ribbentrop's IMT testimony of 1 April 1946 (Avalon) and Thomas's PS-2353 (Harvard). Scope: advisors, six node transcripts and summaries, 13 plotted features, 11 reconstruction exhibits and three photograph records, beat gesture notes, decision gate, ground truth, corrections, editorialNote. About 120 atomic statements.

Counts: OK about 95; OVERSTATED 9; LEAK 4 (two sentences plus two exhibit lines, all from Directive No. 1's text); UNSUPPORTED 3 (the "hope" for the wedge, "the High Command's impression", "planners judge" in the present tense); UNCITED 0; attribution problems 6 (listed below).

## Hindsight (point 1)
Nothing first known after 1500 on 31 Aug appears before the gate: no 1600 order, no 7 p.m. answer to Attolico, no Lipski visit, no Kennard 7:15 p.m. report, no 9:15 p.m. message. Those appear only in post-commit outcomes and the debrief.

One near-leak was found and fixed. The text of Directive No. 1 (express permission for the West, conserve forces, order to attack reserved to Hitler, "the Army will hold the West Wall") was in ops_west and in an exhibit. The hour at which it was signed or issued is not in any source, and Halder's 1600 "OKW order for attack" is probably its delivery. Those lines are cut from the pre-gate material. The 0445 attack time now rests on Halder (told at about 1350, before the 1500 deadline), not on the directive.

## Changes
| Where | Before | After | Reason |
|---|---|---|---|
| ops_order, last sentence | Thomas "has told the High Command" | "told General Keitel" | c056: Thomas's own account says Keitel |
| ops_order claims | c002, c007 (directive) | removed | directive text kept out of the fog |
| ops_west | 3 sentences: first shot / no crossing without express permission / conserve forces, order reserved to you | one sentence: the directive the OKW is "expected" to issue (first shot, neutrality), per Halder 29 Aug, "Probable directive" | LEAK: c005/c006 come only from Directive No. 1. Beats 4 and 5 deleted |
| intel_london, "plan has been to drive a wedge ... in the hope England accepts and Poland refuses" | cut | The note says "England will perhaps accept, Poland probably not" and is Halder's, not Ribbentrop's. Moved to the exhibit as the exact quotation |
| intel_london, "I said in the spring ..." | cut | c180 is minutes read to him that record him saying it, and it repeats the debrief and the "soft" line. The line remains in the exhibit worded as "minutes record" |
| intel_london, "The impression in the High Command is that England is soft" | "Jodl's general impression on the twenty-ninth was that England is soft ..." | c158 is Jodl's, to Halder, 29 Aug 1800 |
| intel_london, "sixteen points" | "the proposals you dictated" | Henderson says "sixteen or more articles"; Ribbentrop only "I think 16" |
| intel_london, "on the twenty-fifth came the Anglo-Polish treaty" | "on hearing on the twenty-fifth that the Anglo-Polish agreement was ratified" (merged with the "came to you at once" sentence) | c013 supports only his hearing of the ratification |
| intel_london, Ciano | "You have said" | "You told Ciano on the twelfth of August" | c145 is dated 12 Aug |
| intel_london, length | 234 words by my count (201 by build.py's count before trimming) | 188 (build.py) | cut the wedge line and the spring line (weak, repeated); merged two sentences. Beats: 10 reduced to 7 |
| intel_london summary | "London has signed its treaty with Warsaw" | "the Anglo-Polish agreement has been ratified" | c013 |
| intel_mediation | "to resist a French and English attack" | "... attack on Italy" | the letter says the attack the French and English would direct against Italy |
| intel_mediation, ops/log_economy 22 Aug lines | "You told the commanders" (said by Ribbentrop and Thomas) | "By the record of your address to the commanders" | neither is recorded as present; editorialNote says so. Brauchitsch's identical line is left (he attended) |
| log_economy | "As the planners judge it ... reserves would not suffice" (present tense) | "As the planners judged it in March ... they found" ; summary "had judged" | c082 is Kennedy's account of the March 1939 situation |
| gate: attack rationale | "you are convinced" | "you told Count Ciano you were absolutely convinced" | c145 is from 12 Aug |
| gate: postpone rationale | "the British are pressing Warsaw, and a Polish refusal ... would drive the wedge deeper" | Henderson's request (c173) plus the Army's note that England would perhaps accept and Poland probably not (c152) | the old text stated an outcome as fact |
| gate: postpone outcome | "had already been put back 24 hours, on 30 August" | "Keitel later recalled ..." | c010 is a recollection |
| gate: postpone outcome | "Warsaw instructed its ambassador" | Kennard reported that Beck would instruct Lipski ... "as a document" | c030 |
| gate: stand_down rationale | "Mussolini offers Danzig without a war" | the immediate cession of Danzig named as the new factor, rest by direct talks | c174 |
| gate: stand_down outcome | "the course that meant no campaign in 1939" | "The Army's timetable allowed a campaign that year only up to 2 September" | c143 |
| historicalOutcome | "Directive No. 1, dated Berlin, 31 August 1939, ... left to England and France" | "Directive No. 1 fixed the attack ... and said that Britain and France should bear the responsibility ..." | the date rests on c001 (HIGH, not verified); the new wording rests on c002 (verified) and c004 (LOW). Claims added to the gate |
| ground truth 2 | "On this the planners were right." | "The Allies did stay inactive." | the first was the briefing's own judgment |
| exhibits: doc_timetable | "0445 (Directive No. 1)" | "(Halder: told of it at about 1350)" | as above |
| exhibits: doc_west_directive | three lines, two from Directive No. 1 | one line (Halder 29 Aug) | as above; source avalon_directive_no_1 removed there |
| exhibits: doc_london_reading | "28 August plan ... hoping" / "treaty" | exact Halder quotation / "agreement ratified; he heard about 4 or 5 p.m." | as above |
| exhibits: doc_polish_estimate, doc_rome, doc_thomas | 5, 9 and 7 long lines | 5, 8 and 7 short lines (every sourced point kept); Thomas's planner lines dated "March 1939" | tray overflow. The tray scrolls (overflow-auto) in any case. I did not view the screenshots |

## Person-by-person (point 2)
- Brauchitsch: recorded only as at the Chancellery on 30 Aug (c010), the author of the 24-25 Aug telegram (c191), and the author of the 25 Aug halt order (c148). Every other line is the Army's position as Halder and Kennedy give it. The editorialNote now says no source records him saying any of it to Hitler, and that the weather remark is Kennedy's summary.
- Ribbentrop: 30-31 Aug lines match Henderson's report (c024, c025) and Ribbentrop's own testimony (c013, c026, c027 for Brauchitsch's line). The Jodl impression and the plan are Halder's notes, now stated as such or removed. The Dahlerus line says "with your knowledge" against "connivance" in the IMT judgment, which is slightly weaker, so it is not overstated.
- Thomas: the lines address Hitler but are phrased as "in every discussion with General Keitel", which is what c056 says. The editorialNote says he warned Keitel, not Hitler.

## Not resolved
- Positions: the Third Army zone, Army Group C zone and the Polish zone before the Tenth Army have no coordinates in any claim (the sources name regions, and c190 names Krzepice-Wieluń for an earlier estimate only). The editorialNote now calls them approximate; I did not move them.
- c043 (Thomas's birth date) is 20 January in one source and 20 February in others; age 49 is correct either way.
- The weather remark (c034) is Kennedy's retrospective summary; no named person reported it on the day. Kept, and owned up to in the editorialNote.
- c001 (Directive No. 1 dated 31 August) and c059/c172 remain unverified HIGH claims and are not used.
- The two Bundesarchiv/portal pages for Brauchitsch and Thomas cannot be text-checked without a browser (unchanged).
- I did not open the three photographs again; the catalogue claims were not re-examined.

Finished with build.py, npm run stage (55 beats, 14 exhibits), check:sources, validate:corpus (all pass) and typecheck (clean).
