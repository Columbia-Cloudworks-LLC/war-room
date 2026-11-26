# Fact-check: rorkes_drift_1879__british (19 November 2026)

Independent audit of `public/corpus/rorkes_drift_1879__british.json` against `dossier.json`, following
`research/rorkes_drift_1879__common/factcheck-brief.md`. Fixes were made in `spec.py`, `staging.json`,
`portraits.json` and (by script) `dossier.json`; the corpus file was regenerated, never hand-edited.

## What was checked

- Every transcript sentence (58), summary, title, crosshair label, feature, gate text, ground-truth item,
  correction, unplotted reveal, the editorial note, every line and caption of the nine reconstructed papers,
  every gesture note and `earlier` label, against the QUOTES of the claims listed for it.
- Source pages re-read through `npm run fetch` (cached): Reynolds's report in the Army Medical Department
  Report for 1878 (p. 261), Spalding's and Chard's reports and the return in the Parliamentary Paper,
  Smith's extract in the Historical Records of the 24th, the Narrative on Lonsdale, the Flag Institute page,
  London Gazette 24784 p. 6494.
- Verifier votes in `verify/*.votes.json` for caveats (c253 "went round", c263, c098 fugitives against attackers).
- The four portrait files and the flag were opened. Screenshots: all 63 were re-shot twice; 13 were opened
  (ops_note 00, 01, 04; ops_force 07, 09, 12; log_stores 05, 07; intel_lookout 04, 06; intel_hospital 11, and
  the two earlier ops_note shots). The rest were not opened.

Roughly 190 atomic statements: about 168 OK, 13 OVERSTATED, 1 UNCITED, 1 LEAK-risk (flagged, kept), 7 UNSUPPORTED.

## Changes

| # | Where | Before | After | Reason |
|---|---|---|---|---|
| 1 | flag (`flag_national`, `portraits.json`) | Evidence and `sourceIds` cited `wikipedia_union_jack`; name "Union Flag (in use since 1 January 1801)" | Evidence is the Commons record plus three Flag Institute quotes (all FOUND by `check:sources`); `sourceIds` = `commons_flag_uk_1801`, `flaginstitute_history_union_flag`; name "Union Flag of 1801" (the Flag Institute's own caption); the Wikipedia source is deleted from the dossier | Wikipedia is not citable. "In use since 1 January 1801" said more than the page: it dates the Act's effect, not the flag's first use |
| 2 | `route_helpmekaar` | allegiance FRIENDLY | NEUTRAL | This was the dashed arrow in the first screenshots: the skin draws a non-neutral ROUTE dashed with an arrowhead at its last point (Helpmekaar), and a one-ref SIGNAL widens the view to every plotted feature, so the arrow sat beside "a note from the third column". No claim gives the note's sender's place. Now a plain road line, like the Isandlwana track |
| 3 | intel_lookout beat 7 | MOVE from `site_isandlwana` to `site_post` | POINT at `site_post`, note in Reynolds's words | The start rested on Smith ("arrived from the camp at Isandhlwana"); the node is Reynolds alone, who says only "on the Natal side of the river galloping in the direction of our post" |
| 4 | intel_lookout beat 10 | focus `zone_zulu` | no focus (paper only) | Reynolds's horsemen did not report a force advancing on the post; that plot rests on Chard |
| 5 | intel_lookout sentence 2, paper line, gesture note | "the missionary, Mr Witt" | "the missionary" | The scan's text of Reynolds's report reads "Missionary Met"; the name is a reading, and c222 (Greaves, unverified) disputes that Witt was there |
| 6 | intel_lookout title | "guns beyond Isandlwana" | "big guns heard" | Reynolds: guns "in our neighbourhood"; the mountain shut the scene from view |
| 7 | `zone_natives` correction | GHOST, "No Native Contingent ... proved to be Zulus" | GHOST kept for the friendly plot; note: "A body of men was there, but it was not the Native Contingent: Reynolds's own report says the natives seen at 13:30 'were the very Zulus who fought against us later on at Rorkes Drift'"; new unplotted `gt_natives` (ENEMY zone, same place, "by Reynolds's report") | The skin labels GHOST "Not there". Reynolds says the men were there and were Zulus. New LOW claim `fc_reynolds_zulus` carries his exact words (machine-checked) |
| 8 | ground truth 2 | "proved to be Zulus"; Lonsdale "at about 14:00 ... its tents" | Reynolds's words quoted; "reached the camp at Isandlwana soon after 14:00" | Quote, and the Narrative says "soon after 2 P.M." |
| 9 | `site_isandlwana` correction | "found them full of Zulus", "at about 14:00", "beside it" | the Narrative's wording | Overstated |
| 10 | `gt_crossing` | "Zulu crossing of the Buffalo", ENEMY, at Fugitives' Drift | "Where the fugitives from Isandlwana crossed, about five miles below the drift", FRIENDLY; note says the Narrative gives no place for the attackers' crossing | c079 is the fugitives' crossing; no claim places the Zulu crossing (verifier caveat on c098) |
| 11 | ground truth 6, believed | "Nothing at the post told where Lord Chelmsford and the rest of the column were." | "The note found at the commissariat store was from the third column, and said the post was to be held at all costs." | Unsourced negative |
| 12 | ground truth 4, believed | "... and counted in its defence" | cut | Glue |
| 13 | ops_force sentence 8; hold rationale | "sick in hospital, which holds thirty-five" ; "Thirty-five men are sick in hospital" | "returned sick, making thirty-five sick in all"; "on the return as sick" | The return says "sick", not where they lay |
| 14 | log_stores sentence 8 and TRACE note | "ten miles by the road" | "ten miles distant" | The Narrative: "10 miles distant" |
| 15 | intel_hospital sentences 6 and 12, summary | hospital "blocked up ... loopholes have been made"; wall "joins it to us" | "are being blocked up ... are being made"; "is to join the two buildings" | Reynolds's own report has the hospital loopholed and taken into the defences after Chard came up; Chard found the work in progress |
| 16 | Dalton (advisor) | rank "Acting Assistant Commissary" with no quote behind it | new LOW claim `fc_dalton_rank` (London Gazette 24784: "Acting Assistant (now Sub-Assistant) Commissary James Langley Dalton", FOUND) | Uncited |
| 17 | historicalOutcome | 'we killed about 350' | 'We killed about 350' | Exact quotation |
| 18 | hold outcome claims | no claim for "rode down" | c165 added | Citation |
| 19 | paper captions (within reach, horsemen, consultation, hill) | no statement that the reports were written afterwards | "written after the day" added | Brief, point 1 |
| 20 | paper "Who is within reach" | last line ran off the tray | caption and two lines shortened (Rainforth now in Spalding's quoted words) | Screenshot ops_force-12 |
| 21 | editorialNote (450 to 438 words) | eclipse sentence; "Chard: Lieutenant Adendorff and a carbineer"; "not 351"; Chard's 1880 account, Hook, Dunne named; Spalding's company "disagreement" | cut or corrected; added: all sources written after the day, the missionary's name left out, Reynolds's birth rests on one website, Chard's portrait cropped above his Victoria Cross | Eclipse rests on unverified HIGH c058/c269; the carbineer is the Narrative's, not Chard's; the others rest on unverified claims; Spalding's report and the Narrative do not conflict |
| 22 | portrait crops | Reynolds bottom edge at the medal ribbon; Dalton close to it | Reynolds 0.6 x 0.6, Dalton raised | No award in frame |

## Points the caller asked to settle

- Durnford's MOVE (ponts to Isandlwana, BOUND, "07:30 this morning"): matches the Narrative ("left bank of the
  Buffalo at Rorke's Drift", "at 7.30 A.M. the force moved off", ordered to Isandhlwana). Kept. The start is the
  approximate ponts plot, not a sourced camp site.
- Spalding's MOVE (post to Helpmekaar, BOUND, "at 14:00"): his own words, "At 2 p.m. on the 22nd instant I left
  Rorke's Drift for Helpmakaar ... to bring up Captain Rainforth's company, 1st Battalion 24th Regiment, to
  protect the ponts". Kept.
- SIGNAL Bromhead to Chard: both ends sourced (Chard: message from Bromhead "at the Camp near the Commt. Stores";
  Smith: "sent down to Lieutenant Chard ... at the ponts"). Kept.
- Ages: Bromhead 33 follows 29 August 1845 (Victoria Cross Online); britishempire.co.uk gives 1844 (34). Disclosed.
  Dalton 46 holds for December 1832 or January 1833. Reynolds 34 follows 3 February 1844, Kingstown: one hobby
  site (Victoria Cross Online); the Commons catalogue title gives only "(1844-1932)". Now disclosed in the note.

## Kept on judgement

- Smith's two wagons for the sick (log_stores, retreat rationale) are before the gate although Smith gives no hour.
  Chard found "two waggons that were on the ground" already going into the same wall when he came up, which is
  what places them; the identification of Smith's wagons with Chard's is an inference, and the note says Smith
  gives no hour. If that is thought too thin, the two sentences and doc_wagons lines 3 to 5 move to the gate.
- The return (drawn up with the report of 25 January) is read out as a paper in the room; the note and the
  caption say it was drawn up afterwards.

## Owed / not resolved

- Reynolds's birth: no second free source. The Army Medical Department report carries nothing on his birth
  (its heading is only "By Surgeon-Major James Henry Reynolds, M.B., V.C."); the Dictionary of Irish Biography
  page returned HTTP 307 again.
- The missionary's name: someone should open the page image of the AMD report (p. 261) to see what is printed.
- `npm run validate:corpus` fails on one line: "sides out of date for rorkes_drift_1879: run `npm run make:sides`".
  The flag's name changed and the manifest still carries the old one; the manifest was not mine to touch.
- Seven archival exhibits are now in `exhibits.json` (two Gazette pages, five photographs). No beat shows them,
  so `npm run stage` leaves them out; I did not merge or check them. The note's "No archive image or period map
  is shown" must change when they are staged.
- The debrief screen (GHOST cross with the new enemy zone over it at Isandlwana) was not screenshotted.
- 50 of the 63 screenshots were not opened.

## Restorable by verification

- c222 (Greaves on Witt and Hammar) or c101: a verified claim would let the missionary be named, or the dispute stated.
- c058, c269: the partial eclipse sentence in the note.
- c127: "not 351".
- c210 and the Hook/Dunne claims (c254, c255): the named fuller accounts.

## Depth after the audit

| measure | this | median |
|---|---|---|
| transcript words | 857 | 871 |
| map features | 9 | 9 |
| sources cited | 27 | 28 |
| beats | 58 | 47 |
| beats with a gesture % | 31 | 38 |
| archival photographs/documents | 0 (LOW) | 2 |
| reconstructions | 9 | 7 |
| ground truth items | 6 | 5 |
| plot corrections / unplotted | 8 / 4 | 2 / 3 |
| editorial note words | 438 | 343 |

MISSING: nothing. LOOK AT: no archival exhibit staged yet; no georeferenced period map.

Checks at the end: build.py wrote the file; `npm run stage` 58 beats, 9 exhibits, 4 of 4 portraits, flag;
`typecheck` clean; `check:sources` "Every usable claim rests on a quote that was found, or on adversarial
verification" (304 live claims, 121 usable); `validate:corpus` passes this briefing and fails only on the manifest line above.
