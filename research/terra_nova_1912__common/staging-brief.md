# Staging brief (Scott's polar journey, 1911 to 1912)

Your brief is research/civil_war_49bc__common/staging-brief.md, read in full and followed, with
every path under `civil_war_49bc__common` replaced by `terra_nova_1912__common` and with the
differences below. Where that brief speaks of Roman matters, the list here replaces it.

- THREE BRIEFINGS, ONE JOURNEY: `terra_nova_pole_party_1912__british` (3 January 1912),
  `terra_nova_buckley_1912__british` (8 February 1912), `terra_nova_barrier_1912__british`
  (11 March 1912). Your task message names yours. Archival exhibits (photographs, maps) were
  delivered into research/terra_nova_buckley_1912__british/exhibits.json with catalogue claims
  `x_...` in that dossier; images are under public/exhibits/terra_nova_1912/. If you stage one of
  the other two, copy each exhibit you use into your own exhibits.json and its claims into your
  own dossier with `python3 research/terra_nova_1912__common/copyclaim.py` (read its header), the
  image files staying where they are. Portraits and the flag are in research/<id>/portraits.json
  already: never edit it.
- THIS EXPEDITION WAS PHOTOGRAPHED AND MAPPED, so fog of war for exhibits is a matter of dates,
  not of invention. THE DATE RULE: before the order, show an image only if it was made on or
  before your decision date AND shows nothing your tent had not seen. Each exhibit's `note` says
  which briefings it suits. Bowers's photographs at the Pole (17 to 18 January 1912) are the
  outcome for the pole-party briefing; the tent and cairn of November 1912 are the outcome for
  all three and belong only to the debrief. A photograph of 1911 used to show what a thing looked
  like (a pony camp, the Barrier surface, a sledge under sail) is captioned with its true date and
  place every time it shows. Shackleton's 1909 maps may lie under the plots before the order (the
  caption: "Shackleton's map of 1909, the best the party had of this ground"); the expedition's
  own printed charts of 1913 are afterTheFact. Open every image you use (Read tool).
- The papers on the table are this run's strength: the diaries are their own words. A NOTE or
  TABLE for each thing an advisor reads from or reports, one fact per line, in the diary's wording
  and units, the caption naming whose journal and the date of the entry (Scott's journal, Wilson's
  diary as printed by Cherry-Garrard, Bowers's, Lashly's): the day's run of marches and
  temperatures as a TABLE from the entries; the depot's contents as the journal lists them; the
  ration; what is on the sledge; each man's state as the doctor noted it; the stretch ahead with
  what was met there on the way up. A paper before the gate carries nothing dated after the
  decision moment. A DIAGRAM for the lie of the ground where a claim describes it (the moraine
  under the cliffs, the ice-falls below).
  Movement: the party's own track since the last depot is a MOVE through its sourced camps with
  `earlier`; the supporting parties turning back are MOVEs with `leg: RECALLED` only as far as a
  sourced place; notes and letters sent back are SIGNALs only where both ends are sourced.
- WEATHER IS THE ADVERSARY: every sentence that speaks of cold, wind, sky or surface gets a weather
  picture built from that sentence's own claim (kind WIND, SNOW, FOG, CLOUD or FAIR; intensity;
  the time; the place named; a direction only if the diary gives one: on this polar sheet a
  `headingDeg` is still a compass bearing, the skin turns it). Basis OBSERVED for a reading the
  diarist took; nothing is FORECAST. A run of days that got colder is a loop of two or three
  frames. Temperature is not a weather kind: it goes on the TABLE the advisor reads from.
- `places` for gestures: spec.py, research/terra_nova_1912__common/gazetteer.md,
  research/<id>/gazetteer.md, the `places` of
  src/components/skins/WWIIPlottingRoom/basemaps/rossBarrierToPole.ts, and
  `npm run -s gaz -- find ROSS_BARRIER_TO_POLE "<name>"` (peaks and capes only). A camp or depot
  the journals fix only by latitude is the plotted feature, never a new point. Longitudes west of
  180 are written past 180. If research/terra_nova_1912__common/route/track-chart-trace.json
  exists, a MOVE's `via` may follow its line (it is the 1913 chart's line: afterTheFact as an
  image, but the route already travelled is what the party knew).
- The corpus file is written by `python3 research/terra_nova_1912__common/build.py <id>` from
  research/<id>/spec.py. The note must also say: that the chart is a polar sheet whose ice, rock,
  crevasses and relief are today's open data, that the Barrier's edge has moved since 1911, that
  no relief is drawn south of 85 degrees south, and how camps and depots fixed only by latitude
  were placed.
- The theater ROSS_BARRIER_TO_POLE and its polar projection are new. If the chart itself looks
  wrong (labels colliding, a frame that hides the action, the graticule lettering in the way, a
  depot mark unreadable), say so in your report with the screenshot's path rather than patching
  the skin.
- A throwaway briefing `polar_test__x` may still be in the corpus: ignore `validate:corpus`
  complaints that are only about `polar_test`.
