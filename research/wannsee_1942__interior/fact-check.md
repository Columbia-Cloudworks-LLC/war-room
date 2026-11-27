# Fact-check: wannsee_1942__interior

Independent audit, 26 November 2026, against `dossier.json`, the German transcription of the protocol (de.wikisource), the House of the Wannsee Conference's English translation of 2020 and the Nuremberg translation (Avalon), all re-read in full for this check. Fixes were made in `spec.py`, `make_replay.py`, `staging.json` and `portraits.json`; the corpus file and `replay.json` were regenerated (`build.py`, `make_replay.py`, `npm run stage`).

## Summary

About 230 atomic statements checked: the 50 transcript sentences, 8 summaries and titles, the notice, the gate (prompt, 3 labels, 3 rationales, 3 outcomes, historicalOutcome, 7 ground-truth pairs, 5 corrections, 5 unplotted reveals), the editorial note, 39 map features, the 9 document exhibits line by line, 6 portraits and the flag, and the replay (25 shots, 20 sites, every DEPORT count, tallies, caveats, `otherwise`, `result`).

| Result | Count |
|---|---|
| OK | about 190 |
| OVERSTATED (reworded down) | 24 |
| UNSUPPORTED (cut, or new LOW claim added) | 9 |
| UNCITED (claim added to the element) | 4 |
| LEAK (hindsight before the gate) | 0 |

Fog of war holds: no transcript, feature, rationale or prompt names a killing centre or uses a hindsight claim; Chełmno, Rumbula, Łódź, Minsk and Kaunas appear only in the ground-truth map. Every figure in the table (35 rows and the total) was checked digit by digit against the German and the 2020 translation: all correct.

## Changes

### The reports (the protocol's indirect speech)

| Where | Before | After | Why |
|---|---|---|---|
| n_mandate s0 | "The minutes are headed: meeting on the final solution ..., the twentieth of January 1942, Am Grossen Wannsee." | "The minutes open with the meeting on the final solution ..., held on ... at Am Grossen Wannsee, Berlin." | The heading is "Besprechungsprotokoll"; the words quoted are the opening sentence. |
| n_table s7 | "definitions on racial lines are still lacking there" | "... are in part still lacking there" | German "teilweise dort noch fehlen"; the briefing said more than the protocol. |
| n_buehler s1 | "Transport, he said, played no great part there" | "The transport problem, he said, played no overriding part there" | German "das Transportproblem keine übergeordnete Rolle spielt". |
| n_buehler s2 | "they give his reasons as the danger of epidemics and illicit trading" | "they give his reasons: that there the Jew was an eminent danger as a carrier of epidemics, and disrupted the economy by constant illicit trading" | Said less than, and blurred, the protocol's own words (rule 1: no more, no less). |
| n_mixed s1 | "Heydrich discussed what follows, in the minutes' words, for the moment still theoretically" | "the minutes say, Heydrich discussed what follows, for the moment theoretically" | "still" is the 2020 translation's, not the German "zunächst"; the phrase was presented as the minutes' words. |
| n_mixed s2 | "are to be treated as Jews." | "... treated as Jews in the final solution of the Jewish question." | The protocol's qualifier was dropped. |
| n_mixed s3 | "An exception is one married to a person of German blood where there are children" | names both exceptions, the second (exemptions granted by the highest Party and state authorities, each case reviewed) | The protocol has two exceptions; new LOW claim c395 (German and 2020 quotes, both found). |
| n_mixed s4 | "Anyone exempted is to be sterilised" | "Anyone exempted from evacuation is to be sterilised, to prevent any offspring" | Closer to the German. |
| n_mixed s7 | "... are to be treated as Jews." | "... treated as Jews, and evacuated or sent to an old-age ghetto." | The protocol's consequence was dropped. |
| n_mixed summary | "mixed marriages decided case by case" | "marriages between Jews and people of German blood decided case by case" | Points 4 to 6 are rules, not case by case. |

No sentence puts words in an unnamed mouth: every unattributed passage is given as "the minutes say/record"; the sentence on dissolving marriages is not in the reports; Luther's node attributes the Slovakia, Croatia and Hungary sentences and the "no substantial limitation" sentence to the minutes, not to him.

### The project's voice

| Where | Before | After | Why |
|---|---|---|---|
| notice | "fifteen officials of the German state met in this house to organise the murder of the Jews of Europe" | "fifteen men from ministries, the SS and the Nazi Party met in this house. The memorial in the house today writes that Heydrich called them to involve their offices in the preparations for the murder of the Jews of Europe, and that the meeting gave the coordination needed to extend the genocide to almost the whole of Europe." | Only unverified c004 carried "how to organise the murders", and not all fifteen were state officials. New LOW claim c393 quotes the memorial's page (found). "Murder" and "genocide" kept. |
| gate prompt | "It cuts across the definitions your own ministry wrote." | "Your ministry drew up the Nuremberg race laws on which, the minutes say, all this rests to a certain extent." | "Cuts across" was glue no claim carried; now c049 + c027. |
| historical label | "... and propose forced sterilisation instead" | "Call section four, in this form, endless administrative work, and propose forced sterilisation" | The protocol does not say "instead"; its reason is "the biological facts". |
| historical rationale | "... would bury the administration. ... One general measure would replace all the cases." | "... would mean endless administrative work." (last sentence cut) | Unsourced reasoning. |
| historical outcome | "they be sterilised"; "Lösener later wrote that Stuckart told him the compromise was only apparent, since sterilisation could not be spoken of until after the war" | "all of them able to have children"; "Lösener wrote in 1950 that in September 1942 Stuckart told him ... since for technical reasons it could not be spoken of until after the war" | c367 ("reproductive"); c237 (date of account and of talk, "technical reasons"). |
| accept rationale | "and says he is speaking, for the moment, theoretically" | "and the minutes say he is discussing it, for the moment, theoretically" | Put words in Heydrich's mouth. |
| accept outcome | "a letter drafted for Stuckart in 1942 speaks of about 64,000" | "a letter Lösener drafted for Stuckart in 1942, as Lösener printed it, speaks of about 64,000 in the Reich" | Attribution (c186). c299 added for "alone". |
| reserve rationale | "Nothing obliges you to settle them at this table." | cut | Unsourced. |
| reserve outcome | "Lösener ... later wrote that [they] were in the end essentially spared deportation and murder." | "... wrote in 1950 that [they] were to the last essentially spared "the fate of the Jews"; he added that he could report nothing of the last developments from his own knowledge." | His words, quoted; the project's gloss had been put in his mouth. |
| historicalOutcome | "The meeting lasted about ninety minutes." / "Eichmann said at his trial in 1961 that ... which he turned into 'official language'; asked what had in fact been spoken of ..." | "The House of the Wannsee Conference gives the meeting as about ninety minutes long" / "At his trial in 1961, as the USHMM reports it, Eichmann said ... revised into more 'official language'; asked by a judge in July 1961 what had been spoken of ..." | Attribution (c002, c256, c253). "United States military tribunal" now rests on new LOW claim c394. |
| groundTruth 3 | "... to ghettos in Łódź ..."; "At Chełmno, the first transport had been murdered ..." | "virtually all to ghettos ..."; "Separately, at Chełmno, the first transport, Jews from nearby Koło, ..." | c192 wording; the juxtaposition implied the Reich deportations went to Chełmno. |
| groundTruth 4 | "The count was of everyone the planners meant to reach, not of those within reach." | cut; "such as Ireland, Sweden, Turkey and Great Britain" added | Glue; c262's own examples. |
| groundTruth 5 | believed "transport played no great part"; actual unattributed first sentence | "the transport problem played no overriding part"; "The USHMM states that killing on a mass scale began at Bełżec on 17 March 1942, with Jews deported from Lublin and Lvov ..." | As s1 above; attribution. |
| groundTruth 6 | believed "As the minutes have it, the State Secretary ... heard of all this at the table"; actual "what had been done to the German Jews deported to Riga" | "The minutes have the State Secretary ... hear all this at the table in the language of evacuation"; "the fate of the German Jews deported to Riga (in Lösener's memoir of 1950, their mass murder, as an eyewitness had described it)" | The minutes do not say he first heard it there; "what had been done to" softened what c171 says plainly. |
| groundTruth 7 | "the memorial's historians write" | "the historians Jasch and Kreutzmüller write" | c248 is their introduction, not the memorial's text. |
| gt_lodz | claims c193, c226 | + c192 | "from the Reich" is in c192, not in c193's quote. |
| editorialNote | — | adds that Eichmann's 1961 words are as the USHMM and Wolf Kaiser quote them (transcript not readable online), and that the minutes' voice is a staging convention | Missing disclosures. |

### Exhibits (character by character)

All nine document exhibits were checked against the translation each names. Fixed in `staging.json`: doc_heading `"30 copies. 16th copy."` → `"30 copies", "16th copy"` (the translation prints no full stops); doc_buehler line 1 `"transport does not ..."` → `"transportation does not ..."` (Avalon's word), and its caption now says two lines are the Nuremberg translation; doc_section4 "Exception:" → "One exception:", "Mixed marriages:" → "Full Jews married to persons of German blood:", and the last line labelled "First-degree Mischlinge married to first-degree Mischlinge or Jews:" (without the label it read as all mixed marriages); tab_b caption "England, Ireland, Sweden, Switzerland, Spain, Portugal and Turkey were not under German control" → "The USHMM notes that the estimate took in Jews living in countries outside German control, such as Ireland, Sweden, Turkey and Great Britain" (Switzerland, Spain and Portugal had no claim). Every other quoted line matches its translation exactly.

### Portraits

All six files opened. Stuckart: the crop took in part of the next man's face (seen in the contact sheets); tightened to x 0, w 0.26, h 0.215. Its note said the caption puts him "at far left"; the caption only lists "Stuckart, Henlein (?), Frick (Bildmitte)", so the note now says the crop rests on reading the caption left to right. Bühler: Commons dates it "1942" with no month, so the note now says it may be after the meeting. Heydrich ("ca. 1940/1941", Bundesarchiv description), Hofmann (July 1942, said), Luther and Neumann (undated, said) are as captioned. Flag: correct for the date.

### Replay

| Where | Before | After | Why |
|---|---|---|---|
| Warsaw ring | `held` 400,000 at the opening; `remaining` 100,000 after the Great Deportation | no `held`, no `remaining`; the 400,000 is in the caveat as undated | c388 is undated (its own text says so), and 400,000 minus 265,000 minus 35,000 ignores everyone who died in the ghetto before July 1942, so the ring printed "100,000" as if it were a count. Declared arithmetic is not honest enough when the figure printed on the chart is wrong in kind: cut. |
| Lwów → Bełżec | count 65,000 | no count | c303 says deported from the ghetto and murdered, not that all went to Bełżec. |
| Warsaw → Majdanek | count 42,000 | no count; text and line add 7,000 to Treblinka (c302) | The 42,000 went to three camps; Majdanek's square would have printed 42,000. |
| Theresienstadt | a DEPORT to Auschwitz | a NOTE at Theresienstadt; "way station" cut; destinations as the USHMM gives them | No usable claim names Auschwitz (c298, Treblinka, is unverified). |
| Bełżec shot | "A start in the General Government was what State Secretary Bühler had asked for" | "At the table State Secretary Bühler had said that the General Government would welcome a start there." | He asked only for speed. |
| Sobibór caveat | "its summary box dates the first killing there to April" | cut | No claim carried it (the USHMM page does say so; restorable with a LOW claim). |
| Netherlands → Sobibór | — | adds "Four more transports came from France in March" with an uncounted Drancy → Sobibór line | c292, c318; without it Sobibór's square printed 34,313 as if complete. |
| Białystok | "In August the ghetto was destroyed." | adds the 7,600 held and deported to Treblinka, uncounted line | c315; Treblinka's square now reads "at least". |
| Lwów, Vilna, Minsk | "destroyed", "liquidated" | "killing thousands of Jews"; "children, the elderly and the sick were sent to Sobibór or shot at Ponary"; "killing about 4,000 at Maly Trostinets" | No softening: the plain words c303, c316, c313 carry. Vilna and Minsk lines to Sobibór added. |
| Revolts | one shot for Treblinka and Sobibór, after which Vilna and Minsk were sent to a closed Sobibór | split: Treblinka (2 August), Vilna and Minsk (September, autumn), Sobibór and Riga (October, December) | Chronology. |
| Harvest Festival | "some 42,000 Jews were shot" | "... were killed" | c300's quote says "claimed the lives". |
| Höfle | caveat gave the four figures | adds: as printed there they add up to 631,966, not to the total | Arithmetic on the source's own text; T 71355 cannot give 1,274,166. |
| Lösener shot | "never settled"; "spared deportation and murder" | "not settled during the war"; "spared 'the fate of the Jews'" | c041 (Hitler did not decide it during the war); his words, quoted. |
| Stuckart shot caveat | "United States Military Tribunal IV" | "Military Tribunal IV at Nuremberg, one of the United States Military Tribunals" | New LOW claim c394. |
| `otherwise` | "... propose forced sterilisation in its place. The reason they give is his: the work it would save." | "... in this form would be endless administrative work, and propose forced sterilisation. The reason they give for the proposal is his wish to take the biological facts into account as well." | The protocol's reason for the proposal is "den biologischen Tatsachen Rechnung zu tragen", not saving work. |
| `result` | "Operation Reinhard alone murdered approximately 1.7 million Jews." | adds "in its three killing centres and the related mass shootings" | c299's scope. |

Kept and judged honest: Łódź → Chełmno count 74,300 is the sum of the USHMM's 70,000 Jews and 4,300 Roma in one sentence of one source, and the caveat says so.

## Dossier changes

- c393 (LOW, found): the memorial on Heydrich's aim and the coordination the meeting gave (the notice).
- c394 (LOW, found): Military Tribunal IV, one of the United States Military Tribunals.
- c395 (LOW, found): the protocol's second exception for first-degree Mischlinge.
- c322: added the USHMM sentence "Camp staff killed most of them in the gas chambers upon arrival.", which the claim's text already stated.

## Restorable by verification

- c298: some 18,000 Jews from Theresienstadt to Treblinka (would allow a drawn transport from Theresienstadt).
- c004: the memorial's "15 participants" (the notice now rests on c393 and the protocol's list).
- Sobibór's April 1942 date: a LOW claim from the USHMM key facts would restore the caveat clause (no vote needed).

## Skin and engine (reported, not fixed)

- `src/lib/replay.ts` (DEPORT, about line 593): a DEPORT with `count` and no `remaining` subtracts the count from the source site's `held`, and `ReplayMap.tsx` prints the result as a count of people held. That is a number no source gives; any author who sets `held` and counts a deportation from it gets one.
- `ReplayMap.tsx`: a killing centre's figure has "at least" only when some arrival in the replay was uncounted. Chełmno prints 74,300 to the end of 1943 although the USHMM gives at least 152,000; the legend ("the number deported there to be murdered") reads as a total. A "so far counted" wording, or an author flag for incomplete totals, would fix it.
- In the screenshots (taken before the last text changes) the replay legend shows a force row for the faction and a "Died" key in a replay with no forces, and the debrief chart's legend shows "Own forces / Enemy, located ..." rows for a chart whose advisor is a document. CLAUDE.md says a documents-only chart has its own legend, so this may already be fixed; not re-shot.
- `research/wannsee_1942__common/build.py` writes `notice` and `editorialNote` with no claims, so nothing checks them mechanically; this audit checked them by hand.

## What I did not do

- No screenshots were re-taken (`npm run shoot`); the Stuckart crop change is unverified on screen.
- The Eichmann trial transcript, Yad Vashem and the Library of Congress were not read (they refuse automated access, as the scouts found); nothing here depends on them beyond what the editorial note now discloses.
- The SWEEP from Paris to Kiev for "from west to east" uses two places the sentence does not name; left as a direction gesture.

## Checks

- `npm run -s check:sources -- wannsee_1942__interior`: 402 live claims, 250 usable, 0 untrusted; every usable claim rests on a quote found or on verification.
- `npm run -s validate:corpus`: pass.
- `npm run -s typecheck`: pass.

## Depth after the audit

`python3 .claude/skills/research-battle/scripts/depth.py wannsee_1942__interior`: transcript words 1134 (corpus median 857); ground-truth items 7, corrections 5, unplotted reveals 5; reconstructions 9. LOW against the corpus: advisors (1, by design), words and anchors per node, feature kinds, gestures, exhibits per beat, archival items (0), advisor portraits (the minutes, by design). MISSING: a portrait for "The minutes" (a document; by design). Unchanged by this audit apart from the transcript's word count.
