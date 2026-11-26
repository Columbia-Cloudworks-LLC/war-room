# What the MIT licence covers, and what it does not

The MIT licence in `LICENSE` covers what this project wrote: the application
source (`src/`), the scripts (`scripts/`), the skills and briefs, and the
project's own text in the briefings, dossiers and research notes.

It does **not** cover third-party material that the repository carries or
quotes. That material stays under its own terms, and anyone reusing it must
follow them:

- **Archive images** (`public/exhibits/`, and the map scans and photographs
  under `research/`): each is public domain, openly licensed, or offered for
  non-commercial or educational use. Every image shown by the app carries its
  credit and licence, in the archive's own words, in the briefing that uses it
  (`public/corpus/*.json`, `exhibits`, portraits and flags) and on screen in
  the debrief. A few are non-commercial or no-derivatives (for example
  CC BY-NC-ND): those may not be reused commercially or altered, whatever the
  MIT licence says about the code. This project is non-commercial and
  educational.
- **Generated portraits**: marked "AI" in the app, with the tool that made
  each named in its credit.
- **Map data**: coastlines, rivers and towns from Natural Earth (public
  domain); roads, railways, streams, coast and place names derived from
  OpenStreetMap, © OpenStreetMap contributors, under the Open Database
  License (ODbL) 1.0; ancient places from Pleiades (CC BY 3.0); dates from
  Wikidata (CC0). Relief sources are named in each theater's config under
  `scripts/terrain/`.
- **Quotations**: dossiers quote their sources verbatim, briefly, as evidence,
  each with its URL. The sources remain their authors' and publishers'.

If you hold rights in something here and think it is used wrongly, please open
an issue and it will be corrected or removed.
