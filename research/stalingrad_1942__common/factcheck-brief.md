# Fact-check brief (Stalingrad campaign briefings, 1942-43)

You are the independent fact-checker for ONE War Room briefing (repo root:
/home/viralarchitect/projects/war-room). You did not write it. Read CLAUDE.md, then
.claude/skills/fact-check-briefing/SKILL.md, and carry that skill out on
public/corpus/<briefingId>.json against research/<briefingId>/dossier.json
(research/<briefingId>/claims-used.json lists the claims the author relied on).

How this run differs from the skill text:
- The corpus file is GENERATED. Never edit public/corpus/<id>.json by hand.
  - Text, advisers, map features, the decision gate and the editorialNote live in
    research/<id>/spec.py (each element lists the dossier claim ids it rests on in `claims=[...]`).
    Fix them there, then run `python3 research/stalingrad_1942__common/build.py <id>`.
    build.py refuses claims that are CUT, HINDSIGHT claims used before the gate, and HIGH claims that
    are not VERIFIED, so a fix must rest on claims that are already usable. If a sentence cannot be
    supported by a usable claim, CUT THE SENTENCE (or narrow it to what the claim says); do not add
    new unverified claims. Keep each anchor phrase in `anchors` present verbatim in its transcript.
  - Beats and exhibits live in research/<id>/staging.json and exhibits.json. If you change the number
    of sentences in a transcript, fix that node's beats in staging.json (one beat per sentence, in
    order), then run `npm run stage -- <id>`.
  - Always finish with: build.py, `npm run stage -- <id>`, `npm run validate:corpus`, `npm run typecheck`.
- Pay particular attention to: (1) hindsight leaking into transcripts, summaries, node titles,
  feature labels, beats and exhibit notes (anything the speaker could not have known at the decision
  moment given in research/<id>/scope.md and the briefing's `setting`); (2) numbers, dates, clock
  times and names against the quotes in the dossier; (3) sentences that say more than their claim's
  quote; (4) counterfactual outcomes: each must be an attributed assessment or say plainly that the
  outcome is unknowable; (5) the editorialNote: does it own up to what is reconstructed, to advisers
  who were not present, and to options not recorded in the sources?
- Read pages with `npm run -s fetch -- <url> --text --grep "words"` (cached; HyperWar, archive.org _djvu.txt, the OKW war
  diary PDFs on znaci.org in German, Russian memoirs on militera.lib.ru; OCR spellings and line-break marks are the scan's), not curl. Never spoof a browser user agent or work
  around a site that blocks automated access.
- Particular to this run: (6) THE WRONG MOUTH: several advisers sit in a chair that is not their post (an adjutant in
  the intelligence or supply chair, a chief of staff carrying the intelligence picture) and several nodes follow ONE
  memoir each because two memoirs conflict: check every first-person line and every "I/we" against who the claim says
  said or saw it, and that no node or paper splices two conflicting accounts. (7) Conflicting figures, hours and dates
  (the verifiers found many: read research/<id>/verify/round1/*.votes.json `reason` and `suggestedText` fields where
  that folder exists, else verify/*.votes.json): each must be attributed to its source or left out, in transcripts,
  labels, exhibit lines, gesture notes and the gate. (8) Translations: papers quoted from German or Russian sources
  must be marked as translations and say no more than the quoted original. (9) The editorialNote must stay at or under
  450 words. (10) Exhibits: open every image; nothing may show an outcome (the dead, prisoners, the surrender).
- PORTRAITS AND THE FLAG are being added by a separate agent and may arrive while you work (research/<id>/portraits.json,
  merged by `npm run stage`): check the ones that exist (the likeness shows no outcome; rank and name are as at the
  decision moment; the claim quotes the catalogue record) but do not create, edit or delete that file, and do not report
  a missing portrait as a fault.
- Do not launch subagents. Touch only this briefing's files. A statement that needs an unverified HIGH claim is cut, and
  you list the claim id under "restorable by verification" in your report.
- Write your report to research/<id>/fact-check.md (what you checked, each problem found with the
  sentence, the claim and the fix applied, and anything you could not resolve), and reply with a
  ten-line summary of it.
