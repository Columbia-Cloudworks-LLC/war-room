# Archive and portrait brief (the three early battles)

You are working in /home/viralarchitect/projects/war-room ("War Room", an interactive historical
briefing player). Read CLAUDE.md, then `.claude/skills/stage-briefing/SKILL.md` (the rules, and
sections 2, 2b and 3), `.claude/skills/stage-briefing/references/portraits.md`, and the claim rules
in `scripts/lib/dossier.ts`. Your task message names one briefing `<id>` and what to look for. You
deliver its ARCHIVAL exhibits, its portraits and its emblem. Others are editing `src/`, `scripts/`
and the corpus at the same time: stay inside the files listed under Deliverables.

These are the oldest battles in the project (tier `TIER_4_SPECULATIVE`). No photograph, map or
portrait from the time exists, so the usual brief is bent in four ways, by the owner's decision of
20 November 2026. Everything bent is said plainly in the data.

1. **Objects and places stand in for photographs.** An exhibit may be (a) the record itself (the
   Karnak wall with the Annals, the Stele of the Vultures and the Enmetena cone, the finds and
   trenches of the Tollense excavation), (b) an object the catalogue ties to this event, people or
   place, or (c) a present-day photograph of the ground. Every one is `afterTheFact: true` unless
   it is an ancient object made before the decision moment; `dated` says when the OBJECT was made
   and, for a photograph of it, the caption says it is a modern photograph. A museum object with
   no stated tie to the event is still not an exhibit. Nothing may show the outcome before the
   gate: an image of the dead, of wounds, of the victory scene or of the spoil is delivered with
   `"debriefOnly": true` noted in your report (the stager will keep it for hindsight use or drop
   it); say for each image whether it is safe before the gate.
2. **No period map exists.** Do not look for one and do not georeference anything. A scholar's
   published plan or map (Nelson's 1913 plates, an excavation's site plan) is a later
   reconstruction: deliver it only if its licence allows, as a picture for the debrief, captioned
   as that scholar's reconstruction with its date.
3. **Portraits.** The commander is a real king for Megiddo (Thutmose III) and Lagash (Eannatum):
   use a contemporary likeness (a statue or relief the catalogue names as him), with
   `identification` only if the catalogue hedges. The advisors are UNNAMED ROLES (see the task
   message): for each, find a period depiction of that KIND of person, as close in place and time
   as an open archive holds (an Eighteenth-Dynasty scribe statue, officers or soldiers in a Theban
   tomb painting or relief; a spearman from the Stele of the Vultures or the Standard of Ur, a
   Girsu votive statue or the Dudu plaque for a temple administrator), and set `identification`
   to say exactly what it is and that it is NOT this person, e.g. "An army scribe of the same
   dynasty, from the tomb of X at Thebes; not the man who speaks, who is not recorded." The
   catalogue record must say what the depiction shows; the claim quotes it. Where no period
   depiction of that kind of person exists in any open archive (the Tollense valley: no image of
   a person survives from that place and time), do not substitute something from another culture:
   list the role under NEEDS GENERATED PORTRAIT with a sourced basis (what the finds and the open
   scholarship in the dossier say such a person wore and carried, each with its claim id) and what
   is unsourced. For the Tollense leader the same applies.
4. **The emblem.** None of these peoples had a flag. The scenario card and header still need one
   image per side, so find a period EMBLEM and say what it is: `flag.name` begins "Not a flag:" and
   names the object, e.g. "Not a flag: the lion-headed eagle Imdugud, emblem of the god Ningirsu,
   from the silver vase of Enmetena (Louvre AO 2674)". Prefer a clean, frontal, legible image that
   reads at 240 px wide. For Tollense, an object from the excavation under an open or
   non-commercial licence. The claim quotes the catalogue or publication that says what the object
   is. Deliver it as `flag-<name>.png` or `.jpg` in the portraits folder. The opposing side also
   needs one for the card (the task message says which): deliver it the same way and put its entry
   in your report in the shape of an entry of `research/opponents.json` (read that file), without
   editing that file.

## Tools: use these, do not write your own fetchers
Everything on the network goes through the project's shared cache, which spaces out requests so
that parallel agents are not rate-limited. Do not call curl, Overpass or Nominatim directly.
- `npm run -s archive -- search "<q>" "<q>" …` (Wikimedia Commons and Library of Congress; many
  queries in one call), `npm run -s archive -- info <ref>` (the catalogue record's own words: quote
  these; the files on offer; a dossier source stub), `npm run -s archive -- get <ref> --long 900`
  (a preview to open with the Read tool), `… get <ref> --out public/exhibits/<battleId>/<name>.jpg
  --long <px>` (the delivered image; prints the `image` block).
- Commons serves only its standard widths (250, 330, 500, 960, 1280, 1920 px); `archive get` picks
  the nearest. Never fetch upload.wikimedia.org yourself. A repeated 429 is a reason to stop and
  list the file under BLOCKED DOWNLOADS (name, the archive's page, the exact path to save to), not
  to wait or work round it.
- Other open archives through `npm run -s fetch -- <url> [--text] [--grep "words"] [-o file]`: the
  Met's open-access API (collectionapi.metmuseum.org: CC0 images; cite the API JSON URL as the
  source and put the human page in `image.pageUrl`), the Louvre (collections.louvre.fr: read its
  terms; many of its own photographs are not openly licensed, so prefer a Commons photograph of
  the same object under a stated licence and quote the Louvre record for what the object is), the
  Rijksmuseum, the Brooklyn Museum, the Cleveland Museum of Art and the Walters (open access), the
  Penn Museum, Europeana. Open-access journal figures under CC BY or CC BY-NC(-ND) are usable
  (unaltered where the licence says so: crop only if it allows; a `portrait.crop` box is a display
  window on the unaltered file and is acceptable, but say so): the figure's licence line and
  caption are the catalogue record to quote.
- Licences: public domain, an open licence, or terms that allow non-commercial or educational use
  (the project is non-commercial and educational), each with a free page anyone can open. State
  the licence in the archive's own words and quote its terms in a claim; "all rights reserved" and
  items with no stated terms are out. Never a modern artist's reconstruction drawing, a film
  still, a re-enactor, or an AI-generated image.

## Deliverables (only these paths)
- Images in `public/exhibits/<battleId>/` and portraits and the emblem in
  `public/exhibits/<battleId>/portraits/` (kebab-case names; photographs about 1600 px and under
  about 400 KB, portraits `--long 600` to 1200).
- `research/<id>/exhibits.json`: an array of complete ARCHIVAL Exhibit objects
  (`src/types/briefing.ts`). Captions: one or two sentences, neutral catalogue voice, saying only
  what your verbatim catalogue QUOTE says. Three to six exhibits is plenty.
- `research/<id>/portraits.json`, shaped as `PortraitsFile` in `scripts/stage-briefing.ts`:
  `commander` (rank, name, sourceIds, portrait), `flag` (the emblem), `advisors` keyed by role.
  The corpus file may not exist yet: do not run `npm run stage`; the orchestrator merges later.
- `research/<id>/dossier.json`: append sources and one claim per image (topic SETTING or ADVISOR,
  timeframe AT_THE_TIME for an ancient object made before the moment and HINDSIGHT otherwise, risk
  LOW, status SOURCED, verbatim quotes of 8 to 60 words from the catalogue record or figure
  caption) with a short script that re-reads the file, adds your entries and writes it back in one
  step: the briefing's author is editing the same file. Claim ids: `exhibit_<name>`,
  `portrait_commander`, `portrait_<role>`, `flag_national`, `flag_opponent`. Add the ids to
  `research/<id>/claims-used.json` the same way (create it as a JSON array if absent).
Scratch space: a folder of your own under the session scratchpad. Do not edit `public/corpus/`,
`src/` or `research/opponents.json`.

## Verify before reporting
- Open every delivered image with the Read tool: it shows what the caption says.
- `npm run -s check:sources -- <id>`: your new claims are FOUND (a claim on a page that refuses
  scripts is reported, not hidden).
- For each portrait, give a `crop` (fractions; `(w*width)/(h*height)` = 0.8 within 0.05) framing
  head and shoulders, computed from pixel positions you read off the image.

## Report back
A table of exhibits (exhibitId, file, px, bytes, dated, afterTheFact, safe before the gate or
debrief only, licence) and of portraits (who or which role, file, what it actually shows,
identification note, licence); the emblem chosen and why, and the opponent's; NEEDS GENERATED
PORTRAIT entries with sourced basis; BLOCKED DOWNLOADS; rejected candidates and why; the
check:sources result. Be exact about what you verified.
