# Fact-check: rorkes_drift_1879__zulu

Independent audit of 19 November 2026 against `dossier.json` (98 claims used), the verifiers' notes and suggested texts, and the source pages themselves (the deserter's statement and Schreuder's letter in the History of Frances Colenso and Edward Durnford, pp. 406-411; Bishop Colenso's Note 10 and Vijn's entry before 2 November 1878; Mehlokazulu's statement in Norris-Newman, pp. 79-86; Laband's entries for Dabulamanzi, Vumandaba and Mavumengwana; the three Wikimedia Commons file pages).

Fixes were made in `spec.py`, `staging.json`, `portraits.json` and (four added quotes, by a script that re-reads the file) `dossier.json`; then `build.py`, `npm run stage`, `validate:corpus`, `typecheck`, `check:sources`.

## Result

About 330 atomic statements checked (5 transcripts of 56 sentences, 5 summaries, 11 features, 17 papers of 86 lines, 56 beats, gate, 7 ground-truth items, 5 plot notes, editorial note, commander, 2 advisors, portrait, flag).

| | count |
|---|---|
| OK | about 300 |
| OVERSTATED (reworded) | 9 |
| LEAK (hindsight before the gate, cut) | 2 (the two Narrative rows of `doc_strengths`) |
| UNSUPPORTED (cut or replaced) | 4 |
| UNCITED (source added) | 1 |
| Missing disclosure (added) | 3 |
| Staging faults (paper off the tray, gesture start) | 2 |

No transcript sentence was removed; every node keeps its sentence count, so the beats stay aligned.

## Changes

| Where | Before | After | Why |
|---|---|---|---|
| `doc_strengths` (paper, pre-gate) | rows "Tulwana (2450)" and "Qikazi (1220)" from the War Office Narrative | both rows cut; title "Strengths, as a deserter gave them"; caption rewritten; Narrative dropped from its sources | c006 is HINDSIGHT and is the reveal of ground-truth item 4, which is kept |
| ops_regiments, sentence 3, and its anchor | "The uThulwana is the king's own regiment, and yours, Prince" (anchor "the king's own regiment") | "The king himself was enrolled in the uThulwana, as you were, Prince" (anchor "The king himself") | Laband says only "Like his half-brother Cetshwayo kaMpande, umNtwana Dabulamanzi was enrolled in the uThulwana"; "the king's own regiment" said more. The opening words were added as a quote to c011 |
| ops_regiments sentence 8, its summary, ground truth 4 | "was counted at", "One count of the army" | "was reckoned at", "One reckoning" | the deserter says "about 3000 strong"; no count is recorded |
| intel_orders sentences 8-9, summary, two rationales, ground truth 1 | "men carry his words", "As they repeat them", "Others repeat", "As some carry", "as others repeated it" | "his words ... are also carried in another form", "As it is repeated", "One account of the king's address" | one deserter's statement (reprinted twice), not several men |
| choice `attack`, outcome | "the sources consulted do not record who decided it" | "Laband says Dabulamanzi held no official command and asserted his royal status to lead the assault; the War Office Narrative says the regiments were commanded by him" (c011, c014 added) | an unsourced negative that sat beside two sources which do speak to it |
| choice `turn_back`, outcome | "The drivers say: 'We were saved by that alone.'"; "Colenso's History" | "the drivers say they 'were saved by that alone'"; "The History of the Zulu War by Frances Colenso and Edward Durnford" | the quotation was closed with a full stop the source does not have; the History is Frances Colenso's, the notes to Vijn are the Bishop's, and the text ran the two together |
| ten paper captions | "as Colenso reprints it (1880)" | "as the History of Frances Colenso and Edward Durnford reprints it (1880)" | same confusion of the two Colensos |
| `doc_undi` caption | "Uguku's account by an interpreter (Army and Navy Gazette, 11 October 1879), both as Colenso reprints them" | "taken by the interpreter of a column commander ... as the History ... prints them" | the History says only that "a version" appeared in the Gazette (all three verifiers of c004) |
| `doc_undi` lines | two Laband lines on the iNdlondlo and iNdluyengwe; "umNtwana Dabulamanzi was enrolled..." | one merged line; the Dabulamanzi line now begins "Like his half-brother Cetshwayo kaMpande," | shows the words the reworded sentence rests on; beats re-indexed |
| `doc_delegation` line 1 | Vumandaba: "a trusted iNceku (personal attendant) of the king." | Vumandaba: Cetshwayo "confirmed him as iNceku on his accession in 1873." | in Laband the first phrase is about King Mpande; the sentence "I am the king's attendant" rests on the confirmation (quote added to c293) |
| `doc_wagon_drivers` caption, ground truth 1, editorial note | "Reported at second hand to Bishop Colenso"; "reported to the Bishop of Natal at second hand" | "Reported at second hand by Bishop Colenso"; "whose statement ... the Bishop of Natal reports at second hand" | Note 10 says the drivers "stated"; it does not say to whom |
| ground truth 6; `doc_kwajim` caption; editorial note | "Mitford, who visited him in 1882"; "travelled the country in 1882"; "Mitford's conversations of 1882" | "visited him after the war, wrote in a book of 1883"; "in a book of 1883"; "Mitford's book of 1883" | no usable claim carries 1882 (c046, c049, c090, c092 are unverified); c013 says the passage gives no date |
| ground truth 6, `believed` | "the prince was to lead it over the river" | "the decision at the river was put to the prince" | the briefing never told the player that; it put the decision to him |
| plot correction `site_camp` | "says, without a date, that the whole force moved back" | "says the whole force moved back to the bivouac of the night before" | the statement dates it (towards sunset on the 22nd); "without a date" referred to the printing and misread as the event |
| choice `raid`, outcome | "No source records" | "No source consulted records" | unsourced absolute |
| Mavumengwana's post; ops_river summary | no word on where he is recorded | "Recorded with the reserve as it moved round Isandlwana, not at the river" in both | disclosure was only in the editorial note |
| `commanderTitle` | "Prince of the Zulu royal house, half-brother of King Cetshwayo, with the army's reserve" | "Zulu prince with the army's reserve, half-brother of King Cetshwayo" | the skin printed "PRINCE Dabulamanzi kaMpande / Prince of the Zulu royal house" and "You are the Prince of the Zulu royal house", as if there were one; several of the king's brothers were with the reserve. It claims no command |
| commander `sourceIds` | Narrative, Commons | plus Laband's dictionary | "half-brother" is Laband's (the Narrative says "a brother") |
| portrait `identification` | catalogue gives only "before 1886" | adds that he is identified only by the Commons description, whose source is an image on a weblog, and that no archive record was found | the Commons page gives a blogspot URL as source |
| flag `name` | "...unofficial; no flag is recorded for the Zulu kingdom of 1879" | "Modern flag for the Zulu people (an unofficial Wikimedia Commons design; no flag of the Zulu kingdom of 1879 was found)" | a search result stated as a fact about the kingdom. No date and no "national flag of the kingdom" appear anywhere; the page's own notice "This flag is fictitious, proposed, or unofficial" was added as a quote to `flag_modern` |
| editorial note | "only one society newsletter puts him [Zibhebhu] at the river"; "seventeen papers"; "no flag is recorded for the kingdom in 1879"; "a modern Wikimedia Commons design" | "nothing verified puts him at the river"; "eighteen papers"; "no flag of the kingdom of 1879 was found"; "a modern, unofficial Wikimedia Commons design"; portrait "identified only by its Wikimedia Commons description"; 446 words | two sources in the dossier name Zibhebhu (c248 and the 1979 journal article of c113), neither verified for it; the rest follow the changes above |
| `doc_reserve_turn` | seven lines; the last ran off the tray on the sentence that highlights it (ops_river 6) | split: lines 6-7 moved to a new paper `doc_camp_carried`, same caption; beats 1 and 6 of ops_river repointed | seen in the screenshot |
| ops_river beat 8 (MOVE "to cut them off") | from the bivouac of the 21st to the Batshe mouth | from Isandlwana to the Batshe mouth | the deserter has the reserve go round the north of Isandlwana; nothing has it start from the bivouac |

## The points I was asked to settle

- **Statements taken down afterwards.** Every line of the eighteen papers is about something before the decision moment, and every caption says who took it down and when (the modern historians are named as such). The only pre-gate lines on a HINDSIGHT claim were the two Narrative rows, now cut. Mehlokazulu's "crossed the Buffalo" and "went on to Rorke's Drift" are not shown; only "intending to cut them off" and the Batshe mouth are.
- **Khambula.** "not to attack the entrenchments, but pass them by" (c306) appears only in ground truth 2, as "speaking of Khambula two months later". Before the gate, "which are to be passed by" rests on Laband's "ordered his generals to bypass all prepared enemy positions" (c269, verified, on the January orders), and the paper `doc_historians` shows Laband's and Knight's words on separate lines.
- **Vumandaba and Mavumengwana.** Both posts, the two root summaries, the wagon-drivers' paper, the `turn_back` outcome, ground truth 1 and the editorial note now say it plainly. Vumandaba's recorded words are given as shouted to his own men; nothing presents them as an exchange with Dabulamanzi. His first-person lines (the king's attendant, the delegation of December) are Laband's facts about him; Mavumengwana's (with the reserve in its circle, the other column on the 19th, principal induna of the uThulwana) are the deserter's and Laband's about him.
- **The king's orders.** In the papers each version is on its own sheet under its own source: the deserter through Mr Drummond, Cetshwayo through Longcast to Captain Poole, Vijn, Knight and Laband. In the ground truth each is attributed, with Laband's "categorically forbade" against Knight's "general admonishing". "Mr Drummond" is named only as "Mr Drummond of the headquarters staff", as the History prints it. One verifier's note on c027 says "Drummond died at Isandlwana": that is the verifier's aside, is wrong, and is nowhere in the briefing.
- **Flag, portrait, title:** see the table. The portrait shows a man with a head-ring and necklace and no outcome; the flag image is as described.

## Not resolved, and left as it is

- intel_orders sentence 11 ("he warned them against the entrenched positions of the white men, which are to be passed by") joins Knight's verb to Laband's "bypass". It says no more than Laband (c269) and the gate separates the two historians, so I left it; the stricter course is to end the sentence at "white men" and change the `raid` rationale to match.
- The bivouac of the 21st is plotted CONFIRMED at a point between the deserter's four miles and the Narrative's seven; the paper shows both. The editorial note has no room left to say so.
- The dossier source record for Norris-Newman says Mehlokazulu's statement was "taken after his surrender in August 1879"; the book says "the captured son of Sirayo" and gives no month. The briefing says "after his capture in 1879" and does not use the month.
- `validate:corpus` now reports "sides out of date for rorkes_drift_1879: run `npm run make:sides`", because the flag's name changed; I was told not to touch the manifest. It also reports `rorkes_drift_1879__british.json` citing `wikipedia_union_jack`, which is the other side's file.

## Restorable by verification

- c046, c049 (Mitford's journey dated 1882): would restore the year.
- c248 (Zibhebhu at Fugitives' Drift, SAMHS newsletter): would let the editorial note say what the one source says.
- Nothing else was cut for want of verification.

## What I did not do

- Opened 12 of the 58 screenshots (the root rest view and one or more papers and gestures in each node), not all of them. Re-shot the six changed sentences and looked at four of those again (ops_river 6 and 8, ops_regiments 3 and 8); ops_river 1 and intel_jim 8 were re-shot but not opened. The other shots predate the stager's last caption edits.
- Read the verifiers' notes as merged into the dossier and every `suggestedText` for a used claim; did not read the nine round-1 batch `.md` files.
- Did not re-read Knight's two journal articles, Laband 1998, Macmillan's Magazine, Chard's report or the War Office Narrative; for those I relied on the machine-checked quotes and three verifiers each.
- The two advisors have no portraits (to be generated by the owner).

## Checks

- `build.py`: 5 nodes, 98 claims used, 0 needing verification.
- `npm run stage`: 56 beats on 5 of 5 nodes, 18 exhibits (0 archival), 1 of 3 portraits, flag.
- `validate:corpus`: this briefing passes (5 nodes, 11 features, 21 sources); the manifest and British-side failures are described above.
- `typecheck`: clean. `check:sources`: every usable claim rests on a found quote or on verification; the four added quotes are FOUND.

## Depth after the audit

```
measure                              this  median       range
advisors                                2       3         1-4
nodes                                   5       5         3-6
transcript words                      887     857    276-1125
words per node (median)               178     169      83-211
anchors per node                      3.2     2.6     1.7-3.2
map features                           11       9        4-22
sources cited                          21      28       13-46  LOW
beats                                  56      47       20-61
beats with a gesture %                 32      38       20-73
beats with an exhibit %                98      96      50-100
gestures marked earlier                10       7        1-15
archival photographs/documents          0       2        0-12  LOW
reconstructions                        18       7        3-14
ground truth items                      7       5         4-7
plot corrections                        2       2         1-8
unplotted reveals                       3       3         0-5
outcome words (median)                159      92      49-149
editorial note words                  446     343     169-456
advisor portraits                       0       3         0-4  LOW
MISSING: no portrait for Mavumengwana kaNdlela or Vumandaba kaNtati.
```
