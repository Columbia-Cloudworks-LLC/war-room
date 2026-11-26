# Fact-check: rubicon_49bc__caesarian

Independent audit, 20 November 2026, under `.claude/skills/fact-check-briefing` and
`research/civil_war_49bc__common/factcheck-brief.md`. Fixes went into `spec.py`, `staging.json`,
`exhibits.json`, `portraits.json` and the dossier (one new LOW claim, evidence added to two portrait
claims). After that the build, `npm run stage`, `validate:corpus`, `typecheck` and `check:sources` were run,
and all passed: 472 live claims, 199 usable, 0 untrusted.

## What was checked

- **Every element against its claims' quotes.** That covers the commander, flag and portraits, the three
  advisors (rank, post, age), the five nodes (title, summary, each transcript sentence, crosshair label),
  the eight map features, the 14 reconstructed papers line by line, the 5 archival exhibits, and all 51
  beats (gesture kind, refs, note and `earlier` slip). At the gate it covers the prompt, the three
  rationales and outcomes, `historicalOutcome`, the 6 ground-truth items, the 3 corrections and the 4
  unplotted reveals. The editorial note was checked too.
- **Every verifier `reason` and `suggestedText`** in `verify/`, `verify/round1-3/`. That includes the
  caveats on c099, c137, c073, c354, c370, c331, c359, c284 and c441, and the narrowing of xp11.
  c280, c281 and c282, refuted in round 1 as "known at the moment", are now HINDSIGHT and appear only
  after the gate.
- **Every image, opened:** the portraits (Caesar, Antony, Pollio), the Peutinger crop, the Savignano
  photograph and the Suetonius manuscript crop. I also opened the rebuilt contact sheets for
  log_legions 06-07 and ops_river 04-05, and the gate screenshot (`npm run shoot` was re-run after the fixes).
- **Wikipedia:** no claim in the dossier has evidence on a Wikipedia page. No `sourceIds` entry in the
  corpus file is a Wikipedia page, and no caption still says something only Wikipedia said. The one
  remnant was the Peutinger title "copy of about 1200", fixed below. The three Wikipedia entries
  remain in `dossier.sources` but nothing cites them.

Approximate tally of about 250 atomic statements:

| Classification | Count |
|---|---|
| OK | 225 |
| OVERSTATED | 14 |
| UNCITED | 1 (the commander's rank) |
| LEAK | 0 |
| UNSUPPORTED | 7, all in the editorial note and the portrait/exhibit fields |

## Points the brief asked about

- **Who was at the river.** No transcript sentence puts Antony or Curio at the river as a recorded fact.
  - Antony's lines are about Rome and his flight, and Curio's about Ravenna in December and the terms.
    Only Pollio speaks of the river, as one of "a few of us" (Plutarch 32.4 and 32.7).
  - The editorial note says: Plutarch names only Pollio; Antony and Curio are not recorded at the river;
    Appian and Plutarch have the tribunes, with Curio, reach Caesar before he set out; Caesar and Dio
    have him meet them at Ariminum after the crossing.
  - The Senate's sittings after 7 January are presented as "word has reached you" (c421), not as
    something Antony saw.
- **First-person lines.** Each one is either something a source gives to that man (c055, c058, c059,
  c061, c065, c066, c070, c029, c052) or something his office knew beforehand (c129, c039, c042, c205).
- **The Rubicon plot.** It rests on c457 and c307/c448 for the 1933 renaming, is labelled "traditional
  site", and the note states the dispute and the road. Unchanged.
- **The Caesar portrait's wording.** "Held to be the only surviving portrait made in his lifetime (made
  some years after 49 BC)" had no quote behind it: the Commons page says only "a contemporary Roman
  sculpture" and, in Italian, "Databile attorno al 50-40 a.C.". It is now narrowed to those words.
- **The Caesar portrait's licence.** It was wrong: the file is a Flickr photograph of a statue, licensed
  CC BY 2.0, not public domain. Corrected, with the licence quoted in the claim.
- **Pollio.** The note now says the engraving is "an eighteenth-century image, not a likeness of the
  man". I dropped "No portrait of him from life is known", an unsourced negative. Date and engraver are
  now quoted from the file page.
- **The commander's rank, "Proconsul".** Nothing in the dossier called Caesar proconsul, so I added c458
  (LOW, both quotes FOUND):
  - the LacusCurtius editor's note to Caesar, Civil War 1.9: "his proconsular command in Gaul";
  - Suetonius, Divus Julius 22.1: Cisalpine Gaul with Illyricum, and then Gallia Comata.

  `penelope_caesar_civil_wars` is added to the commander's `sourceIds`.
- **Curio.** No portrait (owed by the owner), as expected.

## Changes

| Where | Before | After | Why |
|---|---|---|---|
| log_legions transcript, sentences 6 and 7 | "Gaius Trebonius has three legions…" / "Gaius Fabius has three more…" | "Gaius Trebonius has legions…" / "Gaius Fabius has as many…" | c123 quotes Edwards's translation ("three legions"), but the Latin of BG 8.54 (The Latin Library) reads "C. Trebonium cum legionibus quattuor … C. Fabium cum totidem". c183 (unverified) notes Holmes also has four. The count is disputed, so it is cut. Both texts agree on "the same number". |
| log_legions summary | "…at hand: five thousand foot and three hundred horse. Six legions winter beyond the Alps…" | "…at hand, and Caesar has five thousand foot and three hundred horse. The rest winter beyond the Alps…" | It equated the Thirteenth with Appian's and Plutarch's total (glue), and "six" rested on the disputed count. |
| Paper doc_forces, Hirtius row | "Trebonius three legions…; Fabius three…" | "Trebonius with legions in Belgium; Fabius with "the same number"…" | The same count. The caption now says the count is not given here. |
| Paper doc_hirtius, line 2 | "…with three legions in Belgium…" | "…with [...] legions in Belgium…" | The same count. |
| log_terms transcript, sentence 6 | "only Marcus Caelius and I voted against it" | "all voted for it except Marcus Caelius and me" | Dio 41.2.1 says "all, except … Caelius and Curio … voted that Caesar must do so". He does not say they voted against. |
| intel_decree summary | "or be held a traitor" | "or be held to be meditating treason" | Caesar's wording (c002). |
| Gate prompt | "The cohorts are at the river…" | "We have come to the river…" | Cohorts at the river are Suetonius's version (c012). The river report follows Plutarch, where the officers have gone ahead to Ariminum: two accounts were spliced. |
| Outcome, choice "cross" | "Caesar himself, who never names the river" | "whose account does not name the river" | c007 covers Book 1, chapters 5-8 only. |
| historicalOutcome | "Caesar's own book does not mention the river" | "Caesar's own account of these days…" | The same reason. |
| historicalOutcome | "the terms he received tended to produce a profound despair of peace" | "Pompey's refusal of a conference tended to…" | c334's quote attaches the phrase to the refusal of a conference. |
| historicalOutcome, unplotted gt_brundisium (label and note) | "sailed" / "Pompey sails" | "started from" / "Pompey leaves" | c359's quote: "started from Brundisium on the 15th of March". |
| Ground truth 2 | "One great officer did change sides" | "One of Caesar's greatest friends did change sides: … Labienus, his legate in the Gallic wars…" | c351's own words. |
| Beat intel_decree 3, `earlier` | "on the seventh" | "before the decree" | The tribunes' intervention is in Caesar BC 1.2, the debate before the decree of the 7th. |
| Beat intel_decree 7, `earlier` | "after the decree" | "in January" | Plutarch does not date the expulsion. |
| Beat log_legions 8 | SWEEP Ravenna to Rome | POINT Rome | This is advice not taken, a choice and not a movement (skill rule 3). |
| Beat log_terms 6 | SWEEP Rome to Ravenna, "Piso and Roscius offer to go to Caesar" | POINT Rome | An offer, not a journey made. |
| Beat log_terms 4, `earlier` | "1 January" | "before the letter" | In Appian 2.32 the consuls refuse the two-legion offer before the letter of 1 January. |
| Beat log_terms 5, note | "Caelius and Curio against" | "all but Caelius and Curio" | Dio's wording. |
| Exhibit map_peutinger_ravenna, title | "(copy of about 1200)" | "(dated by Commons to the 12th century)" | "About 1200" is in no claim (c428 says 12th century). It is the Wikipedia remnant. |
| Exhibit doc_suetonius_ms_rubicon_page, caption | "the public dinner" | "the public show and the crowded dinner" | The page reads "spectaculo publico … interfuit … conuiuio se frequens dedit". |
| Portrait: Caesar | identification "held to be the only surviving portrait…"; dated "made in his lifetime"; licence "Public domain" | "described on its Wikimedia Commons file page as a contemporary Roman sculpture of Caesar and dated there to about 50 to 40 BC…"; dated "about 50-40 BC (Commons file page)"; licence "CC BY 2.0 (photograph)" | No quote supported "only surviving … in his lifetime"; the licence was wrong. Evidence was added to claim portrait_commander. |
| Portrait: Pollio | "…No portrait of him from life is known; this is not a likeness." | "…It is an eighteenth-century image, not a likeness of the man." | The negative was unsourced. Date and engraver quotes were added to portrait_OPS. |
| Commander `sourceIds` | Suetonius and Plutarch (Pompey) | + penelope_caesar_civil_wars (new claim c458) | Supports the rank "Proconsul". |
| Editorial note | (see below) | (rewritten, 448 words) | Two statements cut; disclosures added. |

**The editorial note.**

- **Cut:**
  - "then far ahead of the sun". Every calendar-drift claim (c310, c416, c418) is HIGH and unverified.
  - "Holmes argues for the 11th, Tenney Frank called the night of the 10th the usual belief". c140,
    c145, c385 and c387 are HIGH and unverified.
- **Replaced** with: "the ancient authors quoted give no day, and about 10 January is this project's
  reckoning from the decree of the 7th and the sittings after it". That rests on c001 and c421.
- **Added:**
  - the messengers to the legions are Appian's (Caesar summons them from Ariminum);
  - waiting and drawing back are not recorded as weighed at the river;
  - the words at the river come only after the order;
  - the ages are inferred: Antony from a "probable" birth year, Pollio from a disputed one, Curio from his
    quaestorship and the legal minimum age;
  - the three portraits are later or imagined.
- **Shortened** to stay under 450 words: the licences of the map and manuscript images, which the
  debrief credits show.

## Restorable by verification

- **c385, c387 (or c140, c145):** Holmes for the 11th, and Frank on the night of the 10th as the usual
  belief, back into the note.
- **c416 or c310:** the Roman calendar's lead on the sun (Roman 12 January = Julian 24 November 50 BC).
- **c183:** the disagreement over Hirtius's legion count. A verified claim quoting the Latin "quattuor"
  (The Latin Library, gall8) would let the count come back as "four" with a note on the translation.

## Not changed, but noted

- **ops_river sentence 5 shows the Suetonius manuscript under Plutarch's line about the hired cart.**
  The caption names it as Suetonius's story, so this is not a hidden splice, but a reader may take
  them as one account.
- **intel_pompey beat 8 circles the Capua plot for "many men have been called up" (Caesar BC 1.3).**
  Caesar does not say where. The plot is the feature the sentence is about, so it is allowed.
- **The manuscript crop's file name says "folio-6".** The record gives "image 11 of 278". Harmless, but
  it asserts a folio number no claim gives.
- **Exhibits that no beat shows are left out by the merge, as instructed:** photo_savignano_bridge,
  photo_uso_santarcangelo, photo_pisciatello_ruffio, coin_caesar_elephant_denarius.
- **The theater's roads and small streams are not drawn.** This is the interim build, not a fault.

## Label collisions (skin matter, not patched)

From the re-shot `index.md`, 10 flags:

- **The printed town "Corfinium" lies under the pencil note at Rome in 8 beats:**
  - intel_decree 0, 3 and 7;
  - intel_pompey 1 and 5;
  - log_terms 1, 5 and 6.

  This is the worst: every note on the Rome plot collides with it.
- **log_legions 8:** "Robigo, T." under the "IN DECEMBER" slip, and "Sacer Mons" under the note "bring
  the whole army and lead it to Rome".
- **log_terms 4 is flagged STILL.** I restored a POINT there with `earlier` "before the letter", after the
  shoot. The sheet shows the earlier state.

## What I did not do

- I did not re-open every contact sheet. I opened the changed papers, the river sheets and the gate.
  The debrief screenshots predate my outcome wording changes (`_debrief-*` were re-shot by the same
  run, but I did not open them).
- I did not run new verifications (subagents are not allowed in this run). No HIGH claim was added.
- I did not touch rome_abandoned_49bc__pompeian. Its exhibits do not carry the Peutinger, Savignano or
  manuscript items.

## Depth (`depth.py`) after the audit

| Measure | This briefing | Median | Range |
|---|---|---|---|
| Transcript words | 846 | 857 | |
| Beats | 51 | 49 | |
| Beats with a gesture | 49% | | |
| Reconstructions | 14 | 9 | |
| Archival maps | 3 | | |
| Georeferenced maps | 2 | | |
| Ground-truth items | 6 | | |
| Editorial note words | 448 | | |
| Sources cited | 43 | 28 | 13-46 |

- **MISSING:** no portrait for LOGISTICS Gaius Scribonius Curio (owed, known).
- **LOOK AT:** nothing.
