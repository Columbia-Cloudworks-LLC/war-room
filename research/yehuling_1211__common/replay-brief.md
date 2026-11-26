# Replay brief (Yehuling, 1211: both briefings)

You write the replay (what happened after the order, played on the map) for BOTH briefings of one
battle: `yehuling_1211__mongol` and `yehuling_1211__jin`. Repo root:
/home/viralarchitect/projects/war-room. Read CLAUDE.md ("After the order comes the replay"), then
research/replay__common/author-brief.md in full: that is your brief. The trench-warfare and
landing sections do not apply. A two-sided worked example with one shared generator is
research/cannae_216bc__shared/replay/. Differences and particulars for this run:

- One generator, two files. Write research/yehuling_1211__shared/replay/build_replays.py, which
  writes research/yehuling_1211__mongol/replay.json and research/yehuling_1211__jin/replay.json.
  The scenes and shots are the same battle; what differs per side is `otherwise` (three sentences:
  two saying which other order could have been given and one saying why the telling follows the
  historical one; read each spec's gate), the `advice` verdicts (an advisor's words VERBATIM from
  that side's own nodes: Muqali and Ming'an on the Mongol side, Ming'an on the Jin side), and the
  claim ids (below). Edit the generator, never the json.
- PHASE 1 (now): two staging agents are running `npm run stage` on these briefings, and stage also
  merges replay.json. So until the orchestrator tells you staging is finished, write only DRAFTS:
  have the generator take `--draft` and write replay.draft.json in each folder; do not create
  replay.json and do not run `npm run stage` or `npm run shoot:replay`. Stop when the drafts are
  complete, and report the claims that must be verified before the replay can be staged.
- Claims. Each dossier is research/<id>/dossier.json; claim ids c001 to c457 are IDENTICAL in the
  two dossiers, later ids differ (each author added its own; the restoration scout's 41 claims are
  c461 to c501 on the Mongol side and c462 to c502 on the Jin side, in the same order).
  `python3 research/yehuling_1211__common/show.py <id>` lists claims. Usable = VERIFIED, or LOW and
  SOURCED; never CUT. Prefer claims that are already VERIFIED (about 105 on each side:
  research/<id>/claims-used.json is what each briefing rests on). For a HIGH claim you need that
  is only SOURCED, list it for verification: write research/<id>/verify-needed.json (ids for that
  dossier) and run `python3 research/yehuling_1211__common/mkverify.py <id>` for ONE of the two
  dossiers where the claim is shared (ids up to c457), saying which in your report, so each is
  voted on once. Keep the list to what the replay needs (aim for 30 claims or fewer).
  Split or narrow a compound claim with `python3 research/yehuling_1211__common/addclaim.py`.
  Before running mkverify, make sure research/<id>/verify/ holds no loose batch-*.md or
  *.votes.json from earlier rounds: move any into verify/round2/ (round1/ exists already).
- THE SOURCES DISAGREE and the replay must not splice them silently. The telling follows ONE
  thread and puts the rest in `caveat`s: follow the Shengwu qinzheng lu and Rashid al-Din (one
  campaign under 1211: the frontier forts, Fuzhou, the Jin host on the ridge, the Khitan advice
  refused, Ming'an sent and seized, the fight at Huan'erzui, the rout, the pursuit to Huihebao),
  with Muqali's charge from his Yuan shi biography as that text gives it (its own date is 1212:
  caveat), then the sequel as the texts give it (Xuande and Dexing, Jebe at the Juyong pass with
  the feigned flight as the Secret History tells it, the Mongols before Zhongdu, the withdrawal),
  each attributed in the caveat. The Jin shi's own telling (Chengyu losing heart at Yehuling,
  falling back to Xuanping, refusing the local magnates, the night march, the rout at Huihechuan)
  is the other thread: give it its place honestly, as a scene of its own told as "the Jin history
  tells it differently" or in caveats, whichever reads better; say in your report which you chose.
  What the sources never give must not be invented: no strengths (no source from the Jin side
  gives one; "300,000" and "called 400,000" are Mongol-side figures and belong in a caveat or a
  tally line as attributed), no losses in numbers (`severity`, never `remaining`), no clock times,
  no weather, no formations beyond "two bodies" (Rashid) and the charge (Muqali's biography).
- Places and the chart. Theater NORTH_CHINA_FRONTIER. Coordinates only from
  research/yehuling_1211__common/gazetteer.md and each briefing's own gazetteer.md. Huan'erzui has
  no fix of its own: the fight is in the Yehuling zone on the north face of the ridge (Tu Ji's
  placement, attributed in a caveat). Huihebao is a zone west of Xuanping, approximate. The track
  between sourced places is a reconstruction (the skin says so). Forces: Mongol cavalry in two
  bodies, the Jin host (horse and foot), the Jin rearguard or advance body at Huihebao as the
  texts name it, Jebe's column for the Juyong scene; PEOPLE or ANIMALS only if a claim supports
  them (the Mongol horses at grass are the Jin side's belief, not a fact: do not draw a herd as
  fact).
- Names for the ear: as in each spec (Yehuling, Huan'erzui, Huihebao, Fuzhou, Xuanping, Xuande,
  Dexing, Juyong pass, Zhongdu, Muqali, Jebe, Ming'an, Jiujin, Chengyu). Lunar months as "the
  eighth month". No HH:MM times exist in the sources.
- Tier is TIER_3_CONTESTED (standard): no `inference` marks; doubt goes in `caveat`.
- Do not launch subagents. Do not edit src/, scripts/, either spec.py, staging.json or the corpus
  files.
