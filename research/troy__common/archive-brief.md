# Archive and portrait brief (the two Troy briefings)

**This brief is a delta.** Read `research/early_history__common/archive-brief.md` in full first: its
tools, licence rules, deliverables, claim ids, verification steps and report format apply
unchanged (with your `<id>` and `battleId` from the task message). Then read
`research/troy__common/scope.md` and your briefing's `scope.md` with its "Corrections after
scouting". What differs for Troy (tier `TIER_5_LEGENDARY`, owner's decisions of 20 November 2026):

1. **Troy is legend, and the images are how antiquity pictured it.** An exhibit may be (a) ancient
   art that the catalogue says shows this episode or figure (a vase, relief, gem, coin, wall
   painting, the Tabula Iliaca), (b) an excavated object or structure at Hisarlik or in the Troad
   (the walls of Troy VI, a gate, the plain from the citadel, Beşik Bay, Tenedos from the shore) in
   a present-day or old photograph, or (c) an early modern print or map of the Troad for the
   debrief (Schliemann's or Dörpfeld's plans, public domain). Every one is `afterTheFact: true`;
   `dated` is when the object was made; the caption says what it is, when and where it was made,
   and for ancient art that it is a later artist's picture of the story. Never a modern artist's
   reconstruction, a film still, the modern wooden horses at Troy or Çanakkale, or anything
   AI-generated.
   **Fog of war applies inside the story.** For each image say whether it is safe before the gate.
   Landing (Achaean side): the death of Protesilaus, Achilles killing Cycnus, anything of the war
   after the landing is `debriefOnly`. Horse (Trojan side): any image showing warriors inside or
   climbing out of the horse (the Mykonos pithos), the sack, the death of Priam, Laocoon and the
   serpents is `debriefOnly`; the horse being drawn or standing, with no men shown in it, is safe.
2. **No period map.** No georeferencing. A modern scholar's plan is debrief-only as in the
   early-history brief. A public-domain 19th-century survey map of the plain (Spratt's Admiralty
   map of 1840, Schliemann's or Leaf's maps) may be delivered as a debrief picture.
3. **Portraits: the named figure in ancient art.** For the commander and each advisor in the task
   message, find an ancient work that the holding museum's catalogue (or a Commons record quoting
   it) says shows that figure: best a vase where the name is painted beside him or her, or a
   sculpture, coin or painting catalogued under the name. Greek and Roman art of any century is a
   "later rendition": set `identification` to say what the work is, its date and maker or
   workshop, and that it is an artist's imagining made centuries after the age the story is set
   in, e.g. "Odysseus on an Attic red-figure stamnos by the Siren Painter, about 480-470 BC (British
   Museum): a painter's imagining, not a likeness." Prefer a face that reads at 120 px: a frontal
   or three-quarter head, or a clean profile, over a tiny full figure. Use a different work for
   each person. Only where no ancient depiction under a usable licence exists, list the figure
   under NEEDS GENERATED PORTRAIT with a sourced basis (what the texts in the dossier say of age,
   standing and dress, with claim ids).
4. **The emblem.** There were no flags. One image per side, named "Not a flag: …" and saying what
   the object is and that this project chose it as an emblem.
   - The Achaean host: a Mycenaean object or monument tied to Agamemnon's Mycenae in its catalogue
     record (the relief of the Lion Gate, a Mycenaean ring or shield device), frontal and legible
     at 240 px.
   - The Trojans: an object excavated at Troy itself or struck by Ilion (a find from Troy VI or
     VII in an open collection, or a coin of Ilion with Athena Ilias, said plainly to be centuries
     later). Not the horse.
   Each briefing needs its own side's emblem as `flag` in `portraits.json`, and the other side's
   as an entry in the shape of `research/opponents.json` in your report (the two agents will
   arrive at the same two emblems if they follow the task message: the orchestrator reconciles).
5. Images live once per battle folder: `public/exhibits/troy_landing_1194bc/` and
   `public/exhibits/troy_horse_1184bc/`.
