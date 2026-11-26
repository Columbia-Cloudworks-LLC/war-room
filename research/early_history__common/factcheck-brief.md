# Fact-check brief (the three early battles)

You are the independent fact-checker for ONE War Room briefing (repo root:
/home/viralarchitect/projects/war-room). You did not write it. Read CLAUDE.md, then
research/early_history__common/author-brief.md (the section "Three kinds of statement" is the
standard you hold this briefing to), then .claude/skills/fact-check-briefing/SKILL.md, and carry
that skill out on public/corpus/<briefingId>.json against research/<briefingId>/dossier.json
(research/<briefingId>/claims-used.json lists the claims the author relied on; the decision moment
and the corrections made after scouting are in research/<briefingId>/scope.md).

These are the project's first TIER_4_SPECULATIVE briefings. By the owner's decision (20 November
2026) they may go beyond the record, provided every such element is MARKED: a transcript sentence
listed in its node's `inferred`, or an element carrying `inference`, as SCHOLAR (a named scholar's
or excavator's published reading) or PROJECT (this project's own one-step inference from sourced
facts). So you apply two standards:
- **Unmarked** text is held to the project's old rule: every statement rests on a usable claim that
  is itself a record (an ancient text's own words in a named translation; a find as excavated),
  worded no more strongly than the quote. If it goes beyond that, either MARK it (if a reading or
  basis for it is among the node's `basis` claims) or cut it.
- **Marked** text is held to this: (a) SCHOLAR: a usable claim in the element's `basis` (or
  `claims`) shows that named scholar saying it, with the same hedge; the note or the editorial
  note names who; where scholars disagree the rival is given in the debrief. (b) PROJECT: the
  facts it is inferred from are usable claims in `basis`; it is ONE step from them; the note says
  from what; it is not a number, a name, a quotation, a motive, a weather report or an outcome. A
  marked sentence that fails is cut or narrowed, never left because it is marked.
- A sentence that mixes record and reading must be marked. A reading presented as SCHOLAR that no
  claim attributes to a scholar is either re-marked PROJECT (if it is one step from sourced facts)
  or cut. Check the marks sentence by sentence against spec.py, where a marked sentence is written
  ("text", "SCHOLAR") or ("text", "PROJECT").

How this run differs from the skill text:
- The corpus file is GENERATED. Never edit public/corpus/<id>.json by hand.
  - Text, marks, advisors, map features, the decision gate and the editorialNote live in
    research/<id>/spec.py (each element lists the dossier claim ids it rests on in `claims=[...]`
    and, for readings and inferences, `basis=[...]`). Fix them there, then run
    `python3 research/early_history__common/build.py <id>`. The build refuses CUT claims, HIGH
    claims that are not VERIFIED, and HINDSIGHT claims in `claims` before the gate (hindsight is
    allowed only in `basis`), so a fix must rest on claims that are already usable. If a sentence
    cannot be supported, CUT THE SENTENCE or narrow it; do not add new unverified claims. Keep each
    anchor phrase in `anchors` present verbatim in its transcript.
  - Beats and the papers in the tray live in research/<id>/staging.json, archival exhibits in
    research/<id>/exhibits.json. If you change the number of sentences in a transcript, fix that
    node's beats in staging.json (one beat per sentence, in order), then `npm run stage -- <id>`.
  - Always finish with: build.py, `npm run stage -- <id>`, `npm run validate:corpus`,
    `npm run typecheck`, `npm run -s check:sources -- <id>`.
- Pay particular attention to:
  (1) the OUTCOME before the gate, in transcripts, summaries, node titles, feature labels, beats,
      gesture notes, image captions and every line of every paper: nothing of the dead, the wounds,
      who fled or won, the spoil, the siege, oaths sworn afterwards or later rulers. A paper
      captioned as modern evidence may carry hindsight about ground and gear, never about the
      outcome. A paper captioned as a translation's wording carries only the passage spoken.
  (2) restorations: a word an editor restored in a gap is not the ancient text. Read the
      verifiers' `reason` and `suggestedText` fields in research/<id>/verify/*.votes.json and
      verify/round1/*.votes.json: many passed a claim only as an attribution and noted which words
      are bracketed or queried, or a hedge ("probably", "might", "gut möglich", "we suggest", "at
      least some") that the briefing must keep.
  (3) numbers, dates and names against the QUOTES in the dossier (not the claim text); translators
      differ (the barley figures; Ishtaran or Kadi; Zefti): each figure is attributed.
  (4) THE WRONG MOUTH: an unnamed role may state what the record gives to that kind of person (the
      officers' own speech) or what is marked; a line the record puts in the king's or ruler's
      mouth is his, and an advisor repeating it back to him is a framing that must be marked or
      worded as "you have said".
  (5) negatives ("no text records…", "nobody knows…", "no publication names a winner") need a
      claim that says so, or must be worded as a statement about the texts used here in the
      editorial note only.
  (6) the gate: each counterfactual outcome is an attributed assessment, marked, or says plainly
      that it is unknowable; nothing invented. For Tollense the historical choice itself is a
      reading and is marked; the debrief must give the rival readings.
  (7) the editorialNote (at or under 480 words): does it say that this is a speculative
      reconstruction and how the marks work; what the record is, who made it and when; whose
      translation; that advisors are unnamed roles with assumed ages and voices; which options are
      not recorded as weighed; whose reading is followed and the rivals; whose estimate the BC date
      is; what is modern on the chart; that images are objects and places photographed in modern
      times; that papers in the tray are a translation's wording or modern evidence drawn by the
      project; that portraits of roles are not the individuals; that the "flag" is an emblem; that
      the skin is a placeholder? Every fact in it needs a claim.
  (8) portraits and emblem (research/<id>/portraits.json, merged by `npm run stage`): open every
      image; a role's portrait carries an `identification` saying what it actually shows and that
      it is not the person; the commander's is the catalogue's identification; `flag.name` begins
      "Not a flag:"; nothing shows the outcome; each claim quotes the catalogue record. Do not
      create or delete portraits; you may correct sourceIds, names, notes and crops.
  (9) exhibits: open every image and every screenshot in research/<id>/.shots/ that shows a paper
      or a gesture.
- Read pages with `npm run -s fetch -- <url> --text --grep "words"` (cached; archive.org _djvu.txt
  scans are OCR; CDLI pages interleave transliteration and translation), not curl. Never spoof a
  browser user agent or work around a site that blocks automated access.
- Do not launch subagents. Touch only this briefing's files (never another briefing's, src/,
  scripts/ or the manifest). A statement that needs an unverified HIGH claim is cut, and you list
  the claim id under "restorable by verification" in your report.
- Write your report to research/<id>/fact-check.md (what you checked, each problem found with the
  sentence, the claim and the fix applied, every mark you added, changed or removed, and anything
  you could not resolve), and reply with a ten-line summary of it.
