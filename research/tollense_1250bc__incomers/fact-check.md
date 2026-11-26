# Fact-check: tollense_1250bc__incomers

Independent audit, 20 November 2026, against `dossier.json`, the verifiers' votes and the pages
themselves. Fixes are in `spec.py`, `staging.json` and `dossier.json`; the corpus file was rebuilt
(`build.py`), restaged, validated, typechecked, quote-checked and re-shot.

## What was checked

- All 51 transcript sentences and their marks against `spec.py`, each claim's QUOTE (not its text),
  and the verifiers' reasons (REFUTE and UNCLEAR votes on c082, c134, c161, c164, c190, c245).
- Summaries, titles, crosshair labels, 6 map features and notes, 3 advisors, the gate (prompt, 3
  choices, historical outcome, 6 ground-truth pairs, 2 corrections, 5 unplotted), the editorial note,
  the manifest entry (read only).
- All 12 papers line by line (every quotation mark against the dossier quote), 51 beats, the 4
  archival images that are shown and the emblem (opened), the Commons and Antiquity catalogue pages
  for dates and credits, and a sample of the new screenshots (crossing at node zoom, papers, photos,
  gate, both debrief charts).
- About 230 atomic statements: about 200 OK, 15 OVERSTATED, 0 UNCITED, 3 LEAK (outcome words in notes
  shown before the gate), 12 UNSUPPORTED (9 reworded or cut, 2 marked, 1 given a new LOW claim).

## check:sources

| Claim | Problem | Fix |
|---|---|---|
| c236, c237 (VERIFIED) | The quotes are on the page, word for word (re-fetched). The Leiden server sends the PDF as `binary/octet-stream` from a URL not ending in `.pdf`, so `check-sources.ts` read it as plain text and found nothing. | Source URL of `leiden_fieldschool_2023` given the fragment `#report.pdf` (ignored by the server, tells the checker it is a PDF). Both now FOUND. A cleaner cure is for the script to sniff `%PDF`; scripts are not mine to touch. |
| c084 (unused) | Quote ran across a page break and a figure caption. | Shortened to "there is just one bronze finger ring and a bone pin." |
| c056, c057 (unused) | OSM evidence quoted the gazetteer tool's output, not the page. | Quotes changed to the page's own "Location: 53.7430556, 13.3108333" and "Location: 53.7510411, 13.2930548". |

Result: 274 live claims, 111 usable, 0 untrusted. Two PMC sources stay UNCHECKABLE (not used).

## Changes to the briefing

| Where | Before | After | Why |
|---|---|---|---|
| intel_crossing s6 (SCHOLAR) | It was made to be passable in every season. | By the look of it, it lets people cross this wet ground in every season. | c040 says "likely made the crossing ... possible", not a purpose. Same fix in the first choice's rationale. |
| intel_crossing s8 | Further out, toward the water, there are posts... | Further along its line there are posts... | c228 puts the timbers at today's east bank; where the Bronze Age water stood relative to them is not recorded (c229). |
| intel_valley s7, summary, crosshair, feature label, gesture note, paper heading | firmer ground | higher ground | c266 says the fans stood out above a mire a metre lower; "firmer" was a gloss. |
| intel_valley beat 8 | POINT at site_causeway (was zone_incomers) | gesture removed, paper line kept | The sentence is about any body of people anywhere in the valley. |
| intel_country s2, summary | a greater river | another river | No claim compares the two rivers. |
| intel_country s2 to s4 | unmarked | marked PROJECT (basis c149, c239) | The sea, the lake and the thirteen kilometres cannot be seen from the crossing: the geography is recorded, the scout's knowledge of it is inferred. |
| intel_country s5 (SCHOLAR) | goods have long passed here | it is likely that goods have long passed here | c155: "probably". Same in the third choice's rationale. |
| intel_country s9 (PROJECT) | In the valley itself nobody lives: I have seen no houses there and no graves. | In the valley itself I have seen no houses and no graves. | c199 is an absence of traces, not a statement that nobody lived there. |
| log_goods s1, anchor, summary, ground truth | born in more than one country, and some of them far from this valley | come from more than one country, and some from outside this one | c069 and c247: "non-local", no reliable determination; c248: nothing on birth or childhood. Anchor is now "more than one country". |
| log_goods s3, summary | These are people used to walking long distances and carrying heavy loads. | By their build, these may be people used to walking long distances or carrying heavy loads. | c242: "possibly ... and/or". |
| log_goods s4 | bronze among the goods | bronze with us | "goods" presupposed the caravan; c095 makes trade less likely for the pins. |
| log_goods s5 | closed with bronze fittings | with bronze fittings | c089: closed with a wooden stick. |
| log_goods s7 | metal to trade with as much as metal to mend with | may be metal to trade with | c094: "may"; mending was glue. |
| log_goods s8, summary, ground truth | rings of gold wire wound in a spiral | spiral rings of gold | No claim says wire. |
| ops_men and log_goods notes; LOGISTICS advisor note | "the dead", "the skeletons"; one reading named | reworded without the outcome; each note now says which sentences belong to the host reading (bowmen, swordsman: Inselmann and others) and which to the caravan reading (loads: Jantzen and Lidke), and that the briefing does not choose | Notes are tooltips shown before the gate. |
| feature and correction notes | "no free publication gives", "No count is published", "puts it about 60 metres" | "none of the publications used here gives", "'A handful' is the only count they give", "says it seems to have run" | Unsourced universal negatives; c229's "scheint". |
| choice seek, outcome | About two and a half kilometres to the north | Nearly three kilometres to the north | 2.4 km is Weltzin 32 to Weltzin 35; the causeway is 400 m further (c265 added). |
| choices seek and halt, outcomes | "No source says...", "No source records..., and none says..." | cut ("Unknowable." stands); the halt note says nothing used here records a halt | Negatives with no claim. Caravan sentence now names Jantzen and Lidke. |
| historical outcome | read the spread as the flight; many arrow wounds on the trunk and on the back; offerings | "fits better", "probably downstream"; "wounds probably made by arrows ... some on the back"; "if there was one large event"; "most probably offerings" | Hedges of c049, c111, c185, c199 restored. |
| historical outcome | battle reading only | adds Jantzen and Lidke's caravan reading, "cannot be proven" (c244), and that on both readings the dead are these people | The debrief must give both. |
| ground truth 2 | routine of walking...; "among the intuitive certainties" | "possibly included"; "more likely an intuitive certainty than secure knowledge" | c242, c245 (two verifiers flagged the dropped hedge). |
| ground truth 4 | unmarked | marked SCHOLAR | Typology and wound attributions are readings. |
| doc_mire line 4 | quotation with commas for the source's dashes | two exact fragments | Quotation marks must hold the source's words. |
| editorial note | "today's drained valley"; "Four pictures are archival" | "today's valley"; "The pictures shown" | Drainage rests only on unverified c148; three archival images are not shown. |

Editorial note: now 518 words. Added the portrait sentence (worded "no depiction of a person is
known to this project", since no claim supports a universal), the emblem sentence, and that the
project's inferences include where the river leads.

## Rulings asked for

- **Palstave gloss.** Kept, now sourced: new LOW claim c268 (Wiktionary: "A prehistoric bronze axe of
  the middle Bronze Age..."), quote found by the checker. It also carries "axes" in ops_men and "an
  axe of a foreign pattern" in log_goods, which had rested on the same unsourced gloss. Wiktionary is
  a SECONDARY source used only for the meaning of a word.
- **c198, c255 (CUT).** Nothing leans on them: no "no publication names a winner", no 700 dead.
- **Host or caravan.** Nothing before the gate decides; see the note changes above.
- **zone_incomers.** No text, note, paper or gazetteer line speaks of a circle for the incomers.
  ops_men beat 0 and log_goods beat 0 point at the causeway while the speaker says "those who walk
  with us": consistent with the crosshair. The third was removed (above).

## Restorable by verification

- **c196** (Terberger: conceivable that the winners removed their own dead). Would improve ground
  truth 2 and the halt outcome: it is the excavators' own reason why the dead need not show both sides.
- **c148** (dredging of the 1970s and 1980s to drain the mire): would restore "drained" and explain
  why finds lie on the meadows.
- c044 (Terberger's "Bronzebeil") would source the axe from the excavators instead of a dictionary.

## Not resolved, not done

- `public/exhibits/tollense_1250bc/portraits/leader.jpg` exists but is not in `portraits.json`; not
  opened, not touched.
- The three unshown archival images were not opened, as instructed.
- Screenshots: about 30 of 167 frames looked at. One flag, intel_country-09 STILL (a paper highlight
  only). On the debrief chart the legend covers the labels of the causeway and the east wood; the
  river line is coarse at the crossing zoom. Both are the skin's or the orchestrator's.
- "No text survives" (gate note, editorial note) has no claim; it is the briefing's premise.
- Scope.md still mentions Jantzen's 2020 press remark (c198); it is not in the briefing.

## Depth after the audit

741 transcript words (median 857), 5 nodes, 6 features, 17 sources (LOW), 51 beats, 12
reconstructions, 4 archival photographs shown, 6 ground-truth items, editorial note 518 words.
MISSING: commander and three advisor portraits. Nothing was thinned: no sentence was removed.
