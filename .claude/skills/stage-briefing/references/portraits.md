# Portraits and flags: brief for a research agent

The WWII plotting-room skin shows, in the page header, a portrait of the person the user plays (the commander) with the national flag on a staff just behind it; and above each transcript, a portrait of the advisor speaking. You find those images for the briefings you are given. Read `CLAUDE.md` (research and sourcing policy) first.

## What you produce, per briefing `<id>`

1. Images in `public/exhibits/<battleId>/portraits/` (battleId = the id without `__faction`). Name files after the person (`longstreet.jpg`) and the flag (`flag-csa-1863.png`). A person who appears in several battles may be referenced from the first battle's folder; do not download twice.
2. `research/<id>/portraits.json`, shaped as `PortraitsFile` in `scripts/stage-briefing.ts` (types `CommanderProfile`, `FactionFlag`, `Portrait` in `src/types/briefing.ts`). Advisors are keyed by `role`. A person with no rendition at all is left out for now (the skin draws a silhouette until a generated likeness is added).
3. New sources and claims appended to `research/<id>/dossier.json` with a script that re-reads the file (never rewrite it from memory).
4. `npm run -s stage -- <id>` succeeds, then `npm run -s validate:corpus` passes for it.

Worked example: `research/gettysburg_1863__confederate/portraits.json` and the claims `portrait_commander` and `flag_national` at the end of its dossier.

## Rules

- **Every person gets a portrait** (user decision): faces give the briefing context, so never leave anyone out if any rendition exists.
- **Archive likenesses first.** A photograph, painting, drawing, engraving, print, bust or coin from an archive (Library of Congress, Wikimedia Commons, national archives and museums reachable through `npm run -s fetch`), public domain, openly licensed or licensed for non-commercial or educational use (PD, CC0, CC BY, CC BY-SA; Bundesarchiv CC BY-SA 3.0 de is fine; Commons PD-Japan-oldphoto is fine). Never a modern fan-made or colourised image.
- **Disputed or imagined renditions count.** If the only likenesses are "said to be" (ancient busts and coins), posthumous or imagined (an 18th-century engraving of a Roman consul), use the best-accepted one and set `identification` to a short honest note ("Traditionally identified as Hannibal; the identification is disputed."). The catalogue record must still say whom it is thought to show. A group photograph is acceptable if the record identifies who is where; crop to that person.
- **Generated only as a last resort.** Only if no rendition of any kind exists: do not generate one yourself; list the person under NEEDS GENERATED PORTRAIT in your report with a sourced basis (sex, age at the date, origin, rank, dress or uniform of the time, each with its claim id). The main session writes the person's brief into `research/portrait-briefs.json` (save path, `appearsIn`, sourced `who` and `dress`, what was searched, prompt) and runs `npm run make:portraits-todo`, which lists them in `research/portraits-to-generate.md` for the owner to generate; once the image is in place it adds `generated: { model, basis }`, stages, runs `make:portraits-todo` again (the person drops off the list) and removes the brief; the skin marks it "AI" in the bottom-right. The user may also supply a generated portrait in place of a disputed rendition (done for Hannibal; the Capuan bust stays on disk as `hannibal-capua-bust.jpg`); `basis` then says so, and says what in the image is unsourced.
- **Prefer a likeness close to the decision date**, in the uniform or dress of the time. A later one is acceptable (it shows a face, not an outcome) if nothing near the date exists, but never one that shows the outcome (a surrender, a trial, a prison).
- **One claim per image**, topic `ADVISOR` (portraits) or `SETTING` (flag), timeframe `AT_THE_TIME`, risk `LOW`, status `SOURCED`, quoting 8 to 60 words verbatim from the catalogue record that name the sitter and the maker/date where given. Get the record with `npm run -s archive -- info <ref>` (it prints a dossier source stub); copy quotes from the page `check:sources` reads (`npm run -s fetch -- <url> --text --grep "words"` must find them). Claim ids: `portrait_<role or commander>`, `flag_national`.
- **Commander**: `rank` and `name` as at the decision moment. Its `sourceIds` must name a source whose dossier claim states that person held that command then: look for an existing ADVISOR/SETTING claim first; the portrait's catalogue record suffices if it gives that rank.
- **Flag**: the national flag of the commander's state in use on the decision date (check adoption dates: e.g. the US had 34 stars until 4 July 1863, 48 from 1912). Ancient states with no national flag get none (omit `flag`), unless the user chooses a modern emblem for one (as for Cannae: the red SPQR-and-laurel flag for Rome, a Tanit flag for Carthage); then `name` and the claim must say it is modern and unofficial, not a flag of the date. For a coalition HQ, use the commander's own nation. Commons flag SVGs are fine: download a PNG render with `npm run -s archive -- get "commons:File:<name>.svg" --long 240 --out …png`. The claim must quote a source saying that flag was in use at that date (the Commons file description often does; otherwise a free source on the flag's adoption).
- **Credit and licence** in `image`: tidy the archive's words into "Maker. Institution" and a short licence ("Public domain", "CC BY-SA 3.0 de", "No known restrictions on publication").

## Getting and cropping images

```bash
npm run -s archive -- search "<name> portrait" "<name> <rank>" …       # Commons + LoC candidates (run all queries in one call)
npm run -s archive -- info <ref>                                       # record, files, dossier source stub
npm run -s archive -- get <ref> --long 800 --out public/exhibits/<battleId>/portraits/<name>.jpg   # writes the file, prints the `image` block
```

Open each downloaded image with the Read tool and look at it. Keep files small: `--long 600` for a head-and-shoulders, up to `--long 1200` for a half- or full-length figure.

The skin shows a 4:5 head-and-shoulders box. Unless the image already is one, set `crop: { x, y, w, h }` as fractions of the image's width and height from its top left, such that `(w * width) / (h * height) = 0.8` (the validator allows ±0.05). Frame from a little above the hair to mid-chest, face roughly centred and in the upper half. Compute the fractions from pixel coordinates you read off the image, and after staging, check the crop by screenshot: `npm run -s shoot -- <id> --node <a node that advisor speaks> --sentence 0` writes `research/<id>/.shots/<node>-00.png`; the commander is in the top-left of every shot.

Commons delivers only its standard thumbnail widths (250, 330, 500, 960, 1280, 1920 px): `archive get` picks the nearest and prints the size it got, so a Bundesarchiv scan about 800 px wide arrives at 500 px. Never fetch `upload.wikimedia.org` yourself; the original file is throttled.

**If a download is blocked** (HTTP 429 or similar after one retry pass): do not loop or work around it. Finish everything else (claims, `portraits.json` entry with `crop` left for later), and list the file in your report under BLOCKED DOWNLOADS as: name, the archive's page for the image (e.g. the Commons file page), and the exact path it should be saved to. The user downloads these by hand into `tmp/`; the main session moves them into place and sets the crops.

## Report back

Per briefing: who has a portrait (file, archive, date, any `identification` note), who goes under NEEDS GENERATED PORTRAIT and why (what you searched) with the sourced basis, the flag chosen and why, and the `stage` and `validate:corpus` result. Do not edit anything in `src/`.
