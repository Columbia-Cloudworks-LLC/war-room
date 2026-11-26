# Author brief (the two Troy briefings: the landing; the Wooden Horse)

You are writing one War Room briefing from its research dossier. You did not research it; the
dossier is all you may state. The orchestrator verifies the risky claims you choose and then asks
you to finish. Work in the repo root. Do not launch subagents. Touch only your briefing's
`research/<id>/` folder (in phase 2 also `public/corpus/<id>.json` via the build, and
`public/corpus/manifest.json`).

**This brief is a delta.** The process, the dossier-tidying steps, the spec's shape, the gate and
the phases are exactly those of `research/early_history__common/author-brief.md`: read it in full
first and follow it, with `research/troy__common/` in place of `research/early_history__common/`
for every script (`build.py`, `show.py`, `addclaim.py`, `retag.py`, `cut.py`, `mkverify.py`).
Then read `research/troy__common/scope.md` (the owner's decisions) and your briefing's `scope.md`.
What differs is below.

## The tier: TIER_5_LEGENDARY
Troy is epic tradition, not record. The owner's decision (20 November 2026): the briefing tells
**what named ancient texts say**, cited to them, and says plainly that it is legend.

Kinds of statement:
1. **Told** (unmarked). What an ancient text says, resting on AT_THE_TIME claims worded "In the
   Odyssey (8.505, Murray) …". The advisor speaks inside the story, in his or her own voice and
   present tense; he does not say "Homer tells". The citation under the report names the text.
   An unmarked sentence may say no more than its text does.
   - **Earliest text wins.** Where texts disagree, the sentence follows the earliest (the dossier
     has a claim dating each work; Homer, then the Cycle poems Proclus summarises, then the
     classical authors, Apollodorus, Virgil, Quintus, Tryphiodorus). A detail found only in a later
     text may be used where no earlier text contradicts it. Never blend two incompatible versions in
     one sentence. Every variant you pass over goes in the debrief (a ground-truth pair or an
     outcome), attributed: "Virgil, seven centuries after Homer, has …".
   - Timeframe is judged inside the story: before the gate, only what the briefed side is told to
     know, see, hear or have been foretold up to the decision moment. What the other side hides,
     what comes after, the variants the side could not know, and all scholarship are HINDSIGHT.
2. **A scholar's reading** (`SCHOLAR`), exactly as in the early-history brief. Here it is chiefly
   the map: that Ilios is the mound of Hisarlik, where the camp and the ships lay (the Hellespont
   mouth or Beşik Bay: follow one named reading, give the rival in the debrief), which stream is the
   Scamander, where the Bronze Age shore ran. Every map feature whose place on today's chart is an
   identification carries `inference` SCHOLAR with a note naming who makes it. In the debrief: what
   excavation and the Hittite texts show and do not show.
3. **This project's inference** (`PROJECT`): as in the early-history brief, one step, few, never a
   name, number, quotation, motive, weather or outcome.

Forbidden as ever: invented names, numbers, speech presented as quotation; anything no text says.

## What else differs
- **`legend`** (required top-level spec field, a string): one sentence for the reader, shown before
  the briefing, with every report and in the debrief. Say whose telling this is and that it is not
  a record of events, e.g. "The Trojan War as Greek and Roman poets told it, centuries after the
  age they set it in: a legend, not a record of events." It must rest on dossier claims (list them
  in `legendClaims`; the build ignores that key but the fact-checker reads it).
- **Advisors are the named figures of the tradition**, each with claims for who the texts say they
  are and for their presence at this moment. No text gives an age: set `assumed=True` and a plain
  round `age` guided by what the texts say (Nestor has outlived two generations; Priam is old;
  Achilles is young), and say in the editorial note that ages and voices are staging. `rank` is the
  figure's standing in a word or two ("King", "The seer", "Prince", ""), `post` what the texts make
  them. Accent `en-GB` for all by convention. A woman (Cassandra, Helen) has `gender="FEMALE"`.
  Roles are INTEL, LOGISTICS, OPS, WEATHER: use WEATHER for the seer or priest who reads omens and
  the gods' will (the editorial note says so), INTEL for whoever brings word of the enemy, OPS for
  the counsellor of action, LOGISTICS for ships, supply or the state of the city.
- **The commander** (`commanderTitle`) is the figure who decides in the earliest text that names
  one; if the earliest text has "the Trojans" or "the Achaeans" decide as a body, say so in the
  editorial note and still seat the king.
- **The gate.** The three choices must be the counsels a text records where one does (the Odyssey's
  three for the horse). `isHistorical` is the course the story tells. `historicalOutcome` and each
  `outcome` tell what the texts tell; where a text says what the other course would have brought
  (a prophecy, the poet's own comment) cite it, and otherwise say plainly that the story does not
  say. Do not write that anything "happened": write that the poem, the summary or the poet tells it.
- **`groundTruth`** pairs: "believed" is the side's picture; "actual" is (a) what the story holds
  that the side could not see, (b) where the tellings differ (counts, names, who killed whom), or
  (c) what excavation and the Hittite texts show (marked SCHOLAR). 5 to 7 pairs, at least one of
  kind (c) and one of kind (b).
- **`editorialNote`** (250 to 450 words) must say: that this is legend told from named texts and
  how far each stands from the age it describes; the earliest-wins rule and the main places it was
  applied; which options a text records as weighed; that the advisors' words are reconstructions
  in their voice from those texts and their ages and voices staging; that the date is ancient
  chronography's (whose) and no more; what on the chart is a scholar's identification, that the
  coast drawn is today's and where the Bronze Age shore is reconstructed to have run; that the
  skin is a placeholder drawn for a later era; what was cut.
- **Manifest** (phase 2): `historicalConfidenceTier: "TIER_5_LEGENDARY"`, `dateApproximate: true`,
  `date` the astronomical year alone, title with no date in it.
- Theater `TROAD`: places in `research/troy__common/gazetteer.md` (written by the orchestrator from
  the positions scout) and the theater file's `places`.
- Names are read aloud by a speech engine: prefer the common English forms (Achilles, Ajax,
  Odysseus, Laocoon without diaeresis), and avoid a run of rare names in one sentence.
