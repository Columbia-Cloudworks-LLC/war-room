# Fact-check brief (Yehuling, 1211)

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
    Fix them there, then run `python3 research/yehuling_1211__common/build.py <id>`.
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
  (4) THE WRONG MOUTH and THE SPLICE: every first-person line against who the claim says said or
      saw it; no node or paper may splice two conflicting tellings. This run's fault lines: the year
      (the Yuan shi annals split the fighting between 1211 and 1212; the Muqali and Ming'an
      biographies say 1212; the Shengwu qinzheng lu and Rashid al-Din tell one campaign under 1211;
      the Jin shi has the eighth and ninth months of 1211); who commanded the Jin (Jiujin in the
      Mongol-side texts, never named in the Jin shi, whose commanders are Duji Sizhong and Wanyan
      Chengyu / Husha; Tu Ji's "probably Hushahu"); the numbers (300,000 and "called 400,000" are
      Mongol-side; no Jin-side figure, no Mongol strength and no loss figure exists); one Khitan
      officer (Shengwu) against two names (Rashid, which the translator reads as one man); Chagan's
      report, which concerns Dingxue's force and not Huan'erzui; Jebe's feigned flight, which the
      Secret History sets at the Juyong pass and the spur of Xuande, not at Yehuling; Jiujin's
      order to Ming'an ("if not so, rebuke him"), given once the armies faced each other; Tushan
      Yi's proposal, which his biography puts after the defeat. Every statement from a text is
      attributed to it. Read the verifiers' `reason` and `suggestedText` fields in
      research/<id>/verify/round*/*.votes.json: many passed a claim only as an attribution and
      noted a caveat that the briefing must respect. Check every English rendering of a Chinese
      or Russian quote against the quote itself (subject, number, month, place name).
  (5) counterfactual outcomes: each is an attributed assessment or a participant's report of what
      was on that road, or says plainly that the outcome is unknowable;
  (6) the editorialNote (at or under 450 words): does it own up to what is reconstructed; to
      advisors whose words are drawn from the documented facts and not from a record of what
      they said; to options not recorded as weighed (two of the three on the Mongol side, the
      fall-back on the Jin side); to where the briefing departs from the popular account ("four
      to one", "annihilated", "400,000"); to the disputed year and the manifest's "c. 1211"; to
      who Jiujin was; to ages reckoned from ages at death in sui; to the en-MN and en-CN voices as
      a convention; to places that are approximate zones; to what is modern on the chart (rivers,
      relief, no roads); and to every image, portrait and flag that is later, generated, absent
      or a modern unofficial design?
  (7) portraits and flag (research/<id>/portraits.json, merged by `npm run stage`): open every
      image; the likeness shows no outcome; the Khan's posthumous Yuan court portrait carries an honest `identification` note; a generated portrait is marked as such; the flag is named as a modern, unofficial emblem; rank and name are as at the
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
- THE REPLAY is part of the briefing (`briefing.replay`, generated by
  research/yehuling_1211__shared/replay/build_replays.py, which writes replay.json for BOTH
  briefings: if a replay fault needs fixing, describe it in your report with the scene, shot and
  claim, and fix it in the generator ONLY if the fix is a wording or caveat change that is the same
  for both sides; then run the generator and `npm run stage` for both ids). Check every shot's
  `text` and `caveat` against its claims as you do transcripts: plain telling in `text`, doubt in
  `caveat`, no strength or loss in numbers, no clock time, no weather, the two tellings (the
  Shengwu and Rashid thread; the Jin shi's thread) never spliced; `otherwise` is exactly three
  sentences; each `advice` quote is verbatim from a node of this briefing and its verdict is fair.
  Look at research/<id>/.shots/replay/ if it exists.
- Two known items to settle: (a) on the Jin side the frontier-works paper says "work-units" where
  the transcript says "days of labour": make both say what the claim's quote says; (b) on the
  Mongol side Muqali's `rank` prints before his name as "Commander of ten thousand Muqali": if the
  claims support a shorter honest rank word, use it, otherwise leave it.
