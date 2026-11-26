# Fact-check: rome_abandoned_49bc__pompeian

Independent audit, 2026-11-20, under research/civil_war_49bc__common/factcheck-brief.md and the
fact-check-briefing skill. Decision moment: Pompey outside the walls of Rome, about 17 January 49 BC
(Roman calendar), word in that Caesar has taken Ariminum.

## What was checked

- Every element of spec.py: commander, three advisors (rank, post, age), five nodes (title, summary,
  each transcript sentence, crosshair label), eight map features, the gate (prompt, three choices with
  rationale and outcome, historicalOutcome, six ground-truth items, five corrections, four unplotted
  reveals) and the editorialNote. About 165 atomic statements, each against the claim's quote
  (not its text), its timeframe and the date of the event it describes.
- All 17 reconstructed papers in staging.json, line by line against the quotes; every beat's gesture and
  pairing; the three archival exhibits a beat shows (Temple of Saturn photograph, two Shepherd sheets).
- portraits.json: the three images opened (Pompey head, Cicero bust, Cato bronze), each `dated` and
  `identification` against its Commons claim quote; the flag's name against its claim.
- Verifier `reason` and `suggestedText` fields in verify/, verify/round1, verify/round2 for every
  claim the briefing uses.
- Wikipedia: no dossier source and no briefing `sourceIds` is a Wikipedia page (the only wiki.* source is
  Wikisource's transcription of the 1911 Britannica, allowed). No caption says something only
  Wikipedia said. Nothing in portraits.json or the dossier says the Nerius denarius "names the consuls"
  or was struck "in spring 49 BC". The coin and the 1558 printed page remain in exhibits.json, unshown.
- c127 (Appian's Capua against Caesar's Apulia) is VERIFIED (3 SUPPORT, verify/summary.md), so the
  note keeps its mention of Appian's Capua.
- Contact sheets for every node, the gate; log_means re-shot after the change.

Counts: OK about 140; OVERSTATED 9; UNCITED 0; LEAK 2; UNSUPPORTED 7 (5 fixed by adding a verbatim quote
already on the cited page, 2 cut or reworded).

## Changes

| Where | Before | After | Why |
|---|---|---|---|
| log_means s3 (Lentulus) | "It falls to me, as consul, to open the treasury and provide that money." | cut | LEAK: rests only on c421 (Caesar BC 1.14), which records Lentulus coming to open the treasury on the consuls' day, after the moment. Beat removed; the Temple of Saturn photograph moved to the sentence about the grant from the treasury. |
| log_means summary | "...The consul is to open the treasury for Pompey." | sentence cut | same |
| doc_commands paper | line `Caesar: Lentulus to "open the treasury" for the money for Pompeius` | cut (highlights re-indexed) | same |
| log_means s5 | "Italy has been marked out into districts, each of us answerable for one." | "...with a man answerable for each." | Wrong mouth: "each of us" is Cicero's letter (c003); nothing makes the consul answerable for a district. |
| intel_terms s5 (Cicero) | "Before the decree I tried for a settlement" | "When I came back from Cilicia I tried for a settlement" | OVERSTATED: Plutarch gives no "before the decree" (the claim's gloss, flagged by a verifier); he says Cicero was "just returned from Cilicia", with Lentulus already consul. Quote added to c142. |
| intel_terms s7 | "Cato cried out that you were being deceived again" | "...that you were blundering again in letting yourself be deceived" | Plutarch's words; and "Lentulus still opposed" had no quote: added the Plutarch sentence to c142 (all three verifiers noted it). |
| doc_terms_plutarch caption | "the settlement Cicero tried for before the war" | "...when just returned from Cilicia, with Lentulus already consul. Plutarch gives no day." | same gloss |
| ops_senate summary | "Cato moves that..." | "Cato advises that..." | Plutarch: "advised". |
| log_army summary | "The Senate reckoned Caesar slow and cautious." | "The Senate reckoned Caesar's army slow to arrive from Gaul." | OVERSTATED against c111. |
| hold rationale | "the scandal it would cause shook your idea" | "somewhat shook" | c048: Cicero's own "I think, somewhat shaken". |
| treat outcome | "on 23 January, at Teanum, the consuls and Pompey accepted..."; "Pompey's going to Spain" | "Lucius Caesar brought the message to Pompey and the consuls at Teanum on 23 January, and ... it was accepted..."; "his province" | c179/c139 date the message, not the acceptance; c328 says "his province", no claim names Spain. |
| historicalOutcome | "In February Caesar took Corfinium" | "At Corfinium Caesar dismissed..." | No claim's quote dates Corfinium's fall (the "February" is claim glosses only). |
| groundTruth 3, believed | "The two legions taken from Caesar, wintering in Apulia, and thirty thousand..." | "The soldiers who had come from Caesar, and thirty thousand..." | Spliced Caesar's Apulia into Plutarch's scene; now Plutarch's words only (c415 dropped from that item). |
| editorialNote | (see below) | rewritten, 447 words | See the next section. |
| portraits.json, Pompey | "catalogued as Pompey ... some eighty years after this date, and shows a face, not one drawn from life on the day" | "captioned on Wikimedia Commons as Pompey the Great ... dated there about AD 30 to 50: eighty to a hundred years after this date, so not a likeness from life" | The claim's quote is a Commons caption, not a museum catalogue; AD 30-50 is 78-98 years later. "Copy" is not said, as no quote says it. |
| portraits.json, Cicero | "the identification is the museum's" | "captioned on Wikimedia Commons ... the identification is the record's" | the quote is the Commons description |
| portraits.json, Cato | dated "Bronze bust, Roman period" | "Bronze bust, undated in its record"; identification reworded | "Roman period" is in no quote |
| dossier | quotes added (all FOUND by check:sources): c114 ("flight and migration", used in a transcript sentence and a paper line), c142 (Cilicia; Lentulus still opposed), c143 (Appian's terms, used on doc_terms_appian), c048 ("bouleversement" line on doc_cicero_att7_8), c006 (Dio's "delivered to him both the funds and the troops", on doc_decree_7jan), c054 ("reserves from the old armies of Pompeius", on doc_commands) | | paper lines and a sentence quoted words no claim held |
| dossier claim texts | c116, c030, c243, c340 narrowed to the verifiers' suggestedText (Tullus asks; "says he" unnamed; Cato born about 95 or 94 BC; only the fifty were dismissed unharmed) | | verifier caveats |

### Editorial note

Now says: no ancient text fixes the day and modern reckonings differ; Caesar says only that Pompey
left the day before the consuls; the briefing follows Holmes (17th, consuls the 18th) and Cicero (letter
headed 17 January, and "thoroughly frightened" on the 17th, written two months later); what Caesar puts
on the consuls' day comes only after the gate. Cicero was outside the walls (the unsourced "could not
enter the city" is gone) and his presence rests on Appian. Ages: Cato "about 95 or 94 BC" (was "about 45
or 46"); Lentulus inferred from his praetorship. Added: the December option rests on Cicero's own
impression in a passage of uncertain text; the portraits are later works identified by Commons records
(dates given), Lentulus has none; the Flaminian Way is drawn straight through Narnia and Fanum (the old
note said "Roman roads are not drawn" while one is); the south sheet's hold-out error is 3.1 km (re-run of
the georeference fit: 3146 m; the note said 3.2).

Cut from the note: "Shuckburgh's note puts Pompey's departure on the 7th or 8th". It and the other
earlier reckonings (Nissen, Groebe, Heitland's "soon after the 7th January") rest only on HIGH claims
that are SOURCED, not VERIFIED, so the note cannot name them. It says only that modern reckonings
differ. Note too that c165 is about the date of the tumultus decree (Nissen about the 9th, Groebe just
after the 7th), not about Pompey's departure, so even verified it would not support "Nissen and Groebe
put Pompey's going about the 8th or 9th".

## Checked and left as they are

- Cicero's lines in intel_news are his own letters (12 and 17 January, his talk of 25 December) or the
  news as Plutarch and Appian give it. The towns from the 27 January letter (c417) are said as
  "reported", plotted PROBABLE with "(reported)", and shown on a paper captioned as written ten days
  later. c416 is not used.
- Nothing before the gate rests on the false report of cavalry, Auximum, the treasury opened, the
  consuls' flight, Cato leaving for Sicily (his post says only "allotted the province of Sicily") or
  Labienus. c415 (Caesar's Apulia, from BC 1.14) is used only for where the legions stood in winter,
  which was before the moment.
- The leave rationale's Appian answer is Pompey's reply to Favonius (checked on the page).
- c030 is used only after the gate, as "the argument given for leaving", not named as Pompey's.
- c340: only the fifty are said to be dismissed unharmed.
- Images: nothing shows an outcome. The Cato bronze has CATO cut on its base; the identification
  stays the record's.

## Restorable by verification

- c069, c149, c289, c408 (Shuckburgh's note: Pompey left "on the 7th or 8th"), c158 and c408 (Heitland:
  "soon after the 7th January"), c013 (Shuckburgh: the day is not fixed by Cicero). Verified, they would let
  the note name the earlier reckonings.
- c165 (Nissen, Holzapfel, Groebe on the tumultus decree), if the note is to speak of that decree.
- c026 / c260 / c263 (Tullus as L. Volcacius Tullus): the note marks it as an inference.

## Not resolved / for the owner

- Lentulus Crus has no portrait (owed by the owner; listed in portraits-to-generate.md).
- Label collisions (skin matter, src/ not touched). Worst, from .shots/index.md: the town "Corfinium" under
  the pencil notes at Rome (log_army s0 "outside the city", log_army s8 "as though the city were about to
  be captured", intel_terms s8 the slip "THE TWENTY-FIFTH OF DECEMBER"); "Luceria" under "Capua: Cicero's
  district" (log_means s3); "Varia" under "the house comes to Pompey" (ops_senate s0). STILL flags on
  log_army s1 and ops_senate s10 (paper-only beats).
- The roads and small streams of the interim theater are not drawn (known; not a fault).
- Gesture share is LOW against the corpus (30% against a median of 40%); no MOVE gestures.
- Only log_means was re-shot; the other nodes' sheets predate this audit but their beats are unchanged.

## Checks after the changes

build.py (100 claims, 0 needing verification), `npm run stage` (50 beats, 3 of 4 portraits),
`npm run validate:corpus` (passes; manifest sides and portraits-to-generate.md current),
`npm run typecheck` (passes), `npm run check:sources -- rome_abandoned_49bc__pompeian` (165 usable,
0 untrusted; every added quote FOUND).

## depth.py after the audit

```
measure                              this  median       range
advisors                                3       3         1-4
nodes                                   5       5         3-6
transcript words                      882     846    276-1125
words per node (median)               186     170      83-211
anchors per node                      3.0     2.7     1.7-3.2
map features                            8       9        4-22
feature kinds                           4       3         2-5
sources cited                          37      28       13-46
beats                                  50      49       20-61
beats with a gesture %                 30      40       20-73  LOW
beats with an exhibit %               100      97      50-100
gesture kinds used                      4       4         2-7
gestures marked earlier                 5       7        1-19
archival photographs/documents          1       2        0-12
archival maps                           2       0         0-4
georeferenced maps                      2       0         0-3
reconstructions                        17       9        3-18
weather pictures                        0       0         0-2
ground truth items                      6       6         4-7
plot corrections                        5       2         0-8
unplotted reveals                       4       3         0-5
outcome words (median)                103     105      49-159
editorial note words                  447     437     169-518
advisor portraits                       2       3         0-4

MISSING: no portrait for LOGISTICS Lucius Cornelius Lentulus Crus
LOOK AT: transcripts tell of movement but no beat uses MOVE; beats with a gesture % LOW
```
