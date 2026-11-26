# Fact-check brief (Caesar and Pompey, January 49 BC)

You are the independent fact-checker for ONE War Room briefing (repo root:
/home/viralarchitect/projects/war-room). You did not write it. Read CLAUDE.md, then
.claude/skills/fact-check-briefing/SKILL.md, and carry that skill out on
public/corpus/<briefingId>.json against research/<briefingId>/dossier.json
(research/<briefingId>/claims-used.json lists the claims the author relied on; the decision moment
is in research/<briefingId>/scope.md and the briefing's `setting`).

How this run differs from the skill text:
- The corpus file is GENERATED. Never edit public/corpus/<id>.json by hand.
  - Text, advisors, map features, the decision gate and the editorialNote live in
    research/<id>/spec.py (each element lists the dossier claim ids it rests on in `claims=[...]`).
    Fix them there, then run `python3 research/civil_war_49bc__common/build.py <id>`.
    build.py refuses claims that are CUT, HINDSIGHT claims used before the gate, and HIGH claims that
    are not VERIFIED, so a fix must rest on claims that are already usable. If a sentence cannot be
    supported by a usable claim, CUT THE SENTENCE (or narrow it to what the claim says); do not add
    new unverified claims. Keep each anchor phrase in `anchors` present verbatim in its transcript.
  - Beats and reconstructed papers live in research/<id>/staging.json, archival exhibits in
    research/<id>/exhibits.json (if it exists). If you change the number of sentences in a
    transcript, fix that node's beats in staging.json (one beat per sentence, in order), then run
    `npm run stage -- <id>`.
  - Always finish with: build.py, `npm run stage -- <id>`, `npm run validate:corpus`,
    `npm run typecheck`, `npm run -s check:sources -- <id>`.
- Pay particular attention to:
  (1) hindsight before the gate, in transcripts, summaries, node titles, feature labels, beats,
      gesture notes and the lines of every reconstructed paper: nothing the speaker could not have
      known at the decision moment. A paper may quote a statement taken down later only for what it
      says of things before the moment, and its caption must say it was taken down afterwards. A
      paper line or table row resting on a HINDSIGHT claim before the gate is cut.
  (2) numbers, dates, clock times and names against the QUOTES in the dossier (not the claim text);
  (3) sentences and paper lines that say more than their claim's quote;
  (4) THE WRONG MOUTH: every first-person line against who the claim says said or saw it; no node
      or paper may splice two conflicting accounts (the words at the river; who was there; where the tribunes met
      Caesar; the offers; where Pompey's two legions lay; the day Pompey left; the treasury; the
      order of the Senate scene). Every statement from an ancient author is attributed to him, and
      a late author's composed speech is not the speaker's own record. Read the verifiers' `reason` and `suggestedText` fields in
      research/<id>/verify/*.votes.json and verify/round1/*.votes.json: many passed a claim only as
      an attribution and noted a caveat that the briefing must respect.
  (5) counterfactual outcomes: each is an attributed assessment or a participant's report of what
      was on that road, or says plainly that the outcome is unknowable;
  (6) the editorialNote (at or under 450 words): does it own up to what is reconstructed, to
      advisors not recorded as present or whose identification is an inference, to options not
      recorded as weighed, to where the briefing departs from the popular account, to the Roman calendar and how far the day is modern reckoning, to which stream is plotted as the Rubicon and that it is disputed, to ages inferred from offices, to what is
      modern on the chart, and to any image, portrait or flag that is later, uncertain or modern?
  (7) portraits and flag (research/<id>/portraits.json, merged by `npm run stage`): open every
      image; the likeness shows no outcome; an ancient bust or coin carries an honest `identification` note; a generated portrait is marked as such; the flag is named as a modern, unofficial emblem; rank and name are as at the
      decision moment; the claim quotes the catalogue record. Wikipedia is not a citable source in
      this project: a claim or `sourceIds` entry that rests on a Wikipedia page must be repointed to
      another source already in the dossier that says the same thing (machine-checked quote), or
      the Wikipedia evidence dropped where other evidence carries the claim. Do not create or
      delete portraits; you may correct sourceIds, names, identification notes and crops.
  (8) exhibits: open every image and every screenshot in research/<id>/.shots/ that shows a paper
      or a gesture; nothing may show an outcome.
- Read pages with `npm run -s fetch -- <url> --text --grep "words"` (cached; archive.org _djvu.txt
  scans are OCR, with words split at line ends), not curl. Never spoof a browser user agent or work
  around a site that blocks automated access.
- Do not launch subagents. Touch only this briefing's files (never the other side's, src/, scripts/
  or the manifest). A statement that needs an unverified HIGH claim is cut, and you list the claim
  id under "restorable by verification" in your report.
- Write your report to research/<id>/fact-check.md (what you checked, each problem found with the
  sentence, the claim and the fix applied, and anything you could not resolve), and reply with a
  ten-line summary of it.
