# Fact-check brief (the two Troy briefings)

**This brief is a delta.** Read `research/early_history__common/factcheck-brief.md` in full and
follow it, with `research/troy__common/` in place of `research/early_history__common/` for scripts
and briefs. Read `research/troy__common/author-brief.md` ("The tier: TIER_5_LEGENDARY" and "What
else differs") and your briefing's `scope.md` with its "Corrections after scouting": together they
are the standard. What differs:

- These are `TIER_5_LEGENDARY` briefings. **Unmarked** text is held to this: every statement rests
  on a usable claim saying that a NAMED ancient text tells it (in a named translation), worded no
  more strongly than the quote; the advisor speaks inside the story, but nothing he or she says
  may go beyond what that text tells. Check in particular:
  1. **Earliest wins.** Where the dossier holds two texts that disagree on the point, the sentence
     follows the earlier (dates of composition are dossier claims), and the later version appears
     in the debrief, attributed. A detail from a later text is allowed only where no earlier text
     in the dossier contradicts it. Two versions blended in one sentence is a fault.
  2. **Fog of war inside the story.** Before the gate: nothing the briefed side is not told to
     know at the decision moment (for the Trojans: the men inside, the fleet at Tenedos, the
     beacon, the serpents if they come after the decision in the earliest text; for the Achaeans:
     who dies, how long the war lasts beyond what the seer foretold, the wall). This applies to
     transcripts, plots, beats, papers and images alike.
  3. **Legend never stated as history.** In the gate, the debrief, the editorial note and every
     caption: "the poem tells", "in Apollodorus", never "happened" for the story's events. The
     `legend` sentence must be true to the dossier's claims on the texts' dates.
  4. **The record against the legend.** Everything about excavation, the Hittite texts, the
     shoreline, the site of the camp and the date is a named scholar's reading: marked SCHOLAR,
     attributed in the note, hedged as the scholar hedges, with the rival reading where the
     dossier has one. The date of the war is ancient chronography's, said to be a calculation.
  5. **Staging disclosures.** The editorial note says what the author brief requires, including
     that no text records the council (landing) or names Priam as choosing (horse), that ages and
     voices are staging, and which late text each late detail comes from.
- Marked text (SCHOLAR, PROJECT) is held to the early-history standard unchanged.
- The build is `python3 research/troy__common/build.py <id>`, then `npm run stage -- <id>`.
