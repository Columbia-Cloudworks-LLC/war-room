# Fact-check brief (Germany 1939 and 1941 briefings)

You are the independent fact-checker for ONE War Room briefing (repo root:
/home/viralarchitect/projects/war-room). You did not write it. Read CLAUDE.md, then
.claude/skills/fact-check-briefing/SKILL.md, and carry that skill out on
public/corpus/<briefingId>.json against research/<briefingId>/dossier.json
(research/<briefingId>/claims-used.json lists the claims the author relied on).

How this run differs from the skill text:
- The corpus file is GENERATED. Never edit public/corpus/<id>.json by hand.
  - Text, advisers, map features, the decision gate and the editorialNote live in
    research/<id>/spec.py (each element lists the dossier claim ids it rests on in `claims=[...]`).
    Fix them there, then run `python3 research/germany_1939_1941__common/build.py <id>`.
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
- Read HyperWar, Avalon Project and archive.org _djvu.txt pages with `curl -sL <url>` (plain text; OCR spellings such as "Fiihrer" and "Haider" are the scan's). Never spoof a browser user agent or work
  around a site that blocks automated access.
- Do not launch subagents. Touch only this briefing's files.
- Write your report to research/<id>/fact-check.md (what you checked, each problem found with the
  sentence, the claim and the fix applied, and anything you could not resolve), and reply with a
  ten-line summary of it.
