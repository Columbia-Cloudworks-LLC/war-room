# Map scout brief (D-Day detail pass, November 2026)

The D-Day briefings draw the Atlantic Wall as field works: resistance nests, casemates, batteries,
obstacle belts, minefields, wire, anti-tank ditches and walls, inundations, hedgerows. A path or a
position may be marked SURVEYED only when it is traced from a georeferenced period map; you find
those maps. You do not georeference or trace: tracers do that from your inventory.

Unlike the Verdun pass, period maps are on our side here. The Allied intelligence maps of spring
1944 predate the decisions, so for an Allied staff they are AT_THE_TIME evidence and can be traced
into the briefing chart itself; the after-action maps then give the reveal. So for every sheet say
exactly **when its information is dated** (the overprint's "information as at" date, not the base
map's) and **whose knowledge it is** (Allied intelligence before D-Day; German own-side; Allied or
German after the fact).

## What to look for (your task names the archive or family that is yours)

- Allied beach intelligence, before D-Day: the BIGOT / TOP SECRET NEPTUNE sheets; GSGS 4490
  1:12,500 and GSGS 4347 1:25,000 with **defence overprints** ("Defences: information as at …");
  the 1:7,920 "Omaha Beach East / West" and Utah sheets with obstacle and profile panels; the
  Neptune Monograph's beach sketches and panoramas; chart-maps with gun arcs; obstacle plots from
  the May air photographs; the 1:50,000 GSGS 4250 and 1:250,000 base sheets; Inter-Service
  Topographical Department (ISTD) studies; tide and sun-and-moon tables printed on the sheets.
- German, before D-Day: the Küstenverteidigungs maps, the LXXXIV Corps / 352nd / 716th Division
  position maps (Stützpunkt and Widerstandsnest plots), artillery range maps, obstacle
  (Vorstrandhindernisse) plans, inundation maps, the OB West / Heeresgruppe B Lagekarte of 5-6 June.
- After the fact (hindsight: gate and replay only): the maps of "Omaha Beachhead", "Utah Beach to
  Cherbourg", "Small Unit Actions" (Pointe du Hoe), "Cross-Channel Attack" (the large folded maps),
  the British and Canadian official histories, the 6th Airborne maps, engineer after-action
  surveys of the defences, the 1944-45 Army surveys of the German positions, the FMS manuscripts'
  sketch maps.
- Air photographs of May-June 1944 that show hedgerows, obstacles at low tide, craters, the
  flooded valleys: for tracing bocage pockets and the inundations' edge. IGN "Remonter le temps"
  (France's historical air photographs; say what its licence is in its own words), NARA, NCAP
  (say if it is pay-only), the Laurier air photo collection, Commons.

The ground the briefings need most, in order: Omaha (Vierville to Colleville, WN60 to WN74, and
inland to the Aure); Pointe du Hoc to Grandcamp and Maisy; the Orne mouth, the Caen canal and Orne
bridges at Bénouville and Ranville, Merville and the Dives; the 352nd Division's and LXXXIV
Corps's area from the Vire to the Orne, St-Lô; then the whole assault coast Quinéville to Cabourg
for the launch briefing (Utah's inundations and the Merderet and Douve floods included).

## Rules

- Free online only, under a licence the project can use: public domain, open, or offered for
  non-commercial or educational use (the project is non-commercial and educational). Quote the
  licence or rights statement in the archive's own words, with the URL it is on.
- Use the project's tools from the repo root, never curl: `npm run -s archive -- search "<query>"`,
  `info <ref>`, `get <ref> --out <file> [--long px]` for Commons and the Library of Congress;
  `npm run -s fetch -- <url> [--text] [--grep "words"] [-o file]` for everything else (cached,
  rate-limited, honest client). Commons serves only the standard widths (up to 3840 px): take
  the 3840 rendition and list the original under DOWNLOAD if lines cannot be read at that size.
- Never work around a block (no fake user agents, no web.archive.org copies of bot-walled pages,
  no tile-scraping a viewer that forbids it). One failed retry, then it goes in the DOWNLOAD
  list: item name, the archive's page URL, the direct file URL if there is one, the filename to
  save it as in `tmp/`, and what it would add.
- Download each usable sheet at the largest size freely served into
  `research/normandy_1944__common/works/maps/` under a plain descriptive name
  (`gsgs4490-34-18-ne-vierville-defences-may44.jpg`). Measure pixel sizes on disk (ffprobe or
  `file`). LOOK at each sheet you keep (`npm run -s mapcrop -- <image> --out <png> --scale …`,
  then the Read tool): a catalogue title is not evidence of what a sheet prints. Say what the
  legend distinguishes, in the legend's words, and whether the lines can be read at this size.
- Keep helper files in your own scratch folder (given in your task). Edit nothing else outside
  `works/maps/` and your inventory file. Do not launch subagents.

## Deliver

Write `research/normandy_1944__common/works/maps-<your key>.md` with:

1. **The short answer**: the best sheet for each piece of ground above, before-the-fact and
   after-the-fact, and what was not found.
2. **One entry per sheet on disk**: file, pixel size, title as printed, maker, series and sheet
   number, scale, base-map date and **information date**, whose knowledge it is
   (ALLIED_BEFORE / GERMAN_BEFORE / AFTER), page URL, image URL, licence in the archive's words,
   what its legend distinguishes (quoted), the ground it covers (rough west/east/south/north),
   whether it has a printed grid (Lambert Zone 1 "Nord de Guerre" grid lines help the fit), and how
   well the works can be read at this size.
3. **Seen but not downloaded**, with the reason.
4. **DOWNLOAD list** as a table: item, page URL, file URL, save-as filename, what it adds.

Then return a five-line summary: sheets on disk, the best find, the biggest gap, downloads asked for.
