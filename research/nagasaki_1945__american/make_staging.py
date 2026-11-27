# Writes research/nagasaki_1945__american/staging.json (reconstructions, places, weather, beats).
# Run: python3 research/nagasaki_1945__american/make_staging.py && npm run stage -- nagasaki_1945__american
# Every line on a paper is a usable claim's wording (claim ids in the comments); times in Japanese
# time are the project's conversion of the log's unlabelled clock, one hour behind Tinian (c715).
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
KOKURA = dict(lat=33.8845, lon=130.8743)
NAGASAKI = dict(lat=32.7502, lon=129.8781)

def F(fid): return {"featureId": fid}

places = {
    # OSM way 165351798, North Field (dossier c799; westernPacific.ts)
    "tinian": dict(lat=15.0699, lon=145.6389, label="North Field, Tinian"),
    # westernPacific.ts hand-set place: Natural Earth island, position by eye (no source gives a point)
    "okinawa": dict(lat=26.5, lon=127.95, label="Okinawa"),
}

W = ["wsmrmuseum_special_mission_16"]
exhibits = [
    dict(exhibitId="table_log_outbound", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="Ashworth's flight log: take-off to the rendezvous",
         caption="Entries of Commander Ashworth's flight log, 9 August 1945, as Vincent Jones's Army history prints it and the White Sands Missile Range Museum reproduces it. The log does not say which clock it keeps; the Japanese times are the project's, one hour behind Tinian.",
         sketch=dict(form="TABLE", columns=["Log", "Japan", "Entry"], rows=[
             ["0347", "about 02:47", "\"Take off\""],                                            # c604
             ["0400", "about 03:00", "\"Changed green plugs to red prior to pressurizing\""],    # c604
             ["0500", "about 04:00", "\"Charged detonator condensers to test leakage. Satisfactory.\""],  # c604
             ["0900", "about 08:00", "\"Arrived rendezvous point at Yakashima [sic]\""],         # c733
             ["0920", "about 08:20", "\"One B-29 sighted and joined in formation\""],            # c733
             ["0950", "about 08:50", "\"Departed from Yakashima [sic] ... having failed to rendezvous with second B-29\""],  # c733
         ]), sourceIds=W + ["ahf_hiroshima_nagasaki_bombing"]),
    dict(exhibitId="table_log_kokura", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="Over Kokura: Ashworth's log, and his narrative of 1946",
         caption="Ashworth's flight log as the White Sands Missile Range Museum reproduces it (its 1044 given here as about 09:44 Japanese time, the project's conversion), and his narrative in the Manhattan Engineer District's report of 1946.",
         sketch=dict(form="TABLE", columns=["Source", "Words"], rows=[
             ["Log, 1044 (about 09:44)", "\"Arrived initial point and started bombing runs on target.\""],  # c547
             ["Log", "\"Target was obscured by heavy ground haze and smoke.\""],                           # c547
             ["Narrative, 1946", "\"completely obscured by smoke and haze\""],                             # c647
             ["Log", "\"Two additional runs were made\""],                                                 # c547
             ["Log", "\"at no time was the aiming point seen\""],                                          # c547
             ["Narrative, 1946", "\"anti-aircraft fire bursting around us\""],                             # c647
             ["Narrative, 1946", "\"a number of enemy fighters coming up after us\""],                     # c647
             ["Log", "\"approximately 45 minutes\" in the target area"],                                   # c547
         ]), sourceIds=W + ["avalon_atomic_bombings_hiroshima_2"]),
    dict(exhibitId="note_weather_reports", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="The weather planes' reports, by radio",
         caption="The reports as Ashworth's flight log records them (White Sands Missile Range Museum). Craven and Cate put them at a little after 0900, about 08:00 Japanese time by the project's conversion.",
         sketch=dict(form="NOTE", heading="Weather reports received by radio", lines=[
             "Kokura: \"good weather\"",                                            # c615
             "Kokura: \"3/10 low clouds, no intermediate or high clouds\"",         # c615
             "Kokura: \"forecast of improving condition\"",                         # c615
             "Nagasaki: \"good but increasing cloudiness was forecast\"",           # c540
             "\"For this reason the primary target was selected.\"",               # c540
             "Craven and Cate: \"At a little after 0900\" (about 08:00)",           # c615
         ]), sourceIds=W + ["ibiblio_army_air_forces"]),
    dict(exhibitId="table_cloud_kokura", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="Kokura's sky, as each man put it",
         caption="Each estimate with its author: the weather plane's report in Ashworth's log, Ashworth's log and his 1946 narrative, and Olivi's diary as Alex Wellerstein quotes it from Coster-Mullen's book. They do not agree.",
         sketch=dict(form="TABLE", columns=["Who", "What"], rows=[
             ["Weather plane (Ashworth's log)", "\"3/10 low clouds\""],                               # c615
             ["Ashworth's log", "\"heavy ground haze and smoke\""],                                  # c547
             ["Ashworth, 1946", "\"completely obscured by smoke and haze\""],                        # c647
             ["Olivi's diary", "\"7/10 clouds coverage\""],                                          # c549
             ["Olivi's diary", "\"Bomb must be dropped visually but I don't think our chances are very good.\""],  # c549
         ]), sourceIds=W + ["avalon_atomic_bombings_hiroshima_2", "blog_luck_kokura_22"]),
    dict(exhibitId="table_fuel", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="Fuel, each figure with its author",
         caption="The fuel as the sources give it: Craven and Cate's Army Air Forces history (1953), Bradbury and Blakeslee in the Bulletin (2015), Tibbets (1989), Sweeney as Correll quotes him (2011), the White Sands museum page, and Ray Gallagher's later interview.",
         sketch=dict(form="TABLE", columns=["Item", "Figure", "Who says"], rows=[
             ["Trapped in bomb-bay tank", "600 gallons", "Craven and Cate"],                          # c634
             ["Trapped in bomb-bay tank", "640 gallons", "Bulletin; AtomicArchive"],                  # c634
             ["Tibbets to Sweeney", "\"You don't need it.\"", "Tibbets, 1989"],                       # c535
             ["Rendezvous", "30,000 ft \"instead of 8,000\"", "Sweeney, per Correll"],               # c525
             ["Wait at Yakushima", "no more than 15 minutes", "Briefing (White Sands)"],              # c524
             ["Circled Yakushima", "three-quarters of an hour", "Craven and Cate"],                   # c3001
             ["Over Kokura", "approximately 45 minutes", "Ashworth's log"],                           # c547
             ["Left in the tanks", "1,500 gallons", "Kuharek (White Sands)"],                         # c3003
             ["Iwo Jima", "not enough to get back", "White Sands"],                                   # c3003
             ["Kokura", "\"could only make one more pass\"", "Gallagher"],                                       # c3003
         ]), sourceIds=["ibiblio_army_air_forces", "thebulletin_harrowing_story_nagasaki", "atomicarchive_atomic_bombing_nagasaki",
                        "ahf_general_paul_tibbets", "airandspaceforces_near_failure_at", "ahf_ray_gallaghers_accounts"] + W),
    dict(exhibitId="note_briefing", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="The pre-flight briefing, Tinian",
         caption="The briefing's instructions as the White Sands Missile Range Museum gives them, and what Abe Spitzer wrote of it in We Dropped the A-Bomb (1946).",
         sketch=dict(form="NOTE", heading="At the briefing", lines=[
             "\"Kokura, primary; Nagasaki, secondary\" (Spitzer)",                       # c3008
             "Maps and photographs \"blown up as large as possible and very detailed\" (Spitzer)",  # c3008
             "First: radio silence among the three strike aircraft",                    # c524
             "Second: to the target \"no later than fifteen minutes after the rendezvous at Yakushima\"",  # c524
             "Third: \"the bombing run needed to be visual\"",                          # c524
             "The bomb: \"slightly larger and much more efficient, much more\" (Spitzer)",  # c609
         ]), sourceIds=W + ["archive_we_dropped_bomb"]),
    dict(exhibitId="note_targets", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="The targets, as the field orders gave them",
         caption="509th Composite Group Field Order No. 16, 9 August 1945, as Craven and Cate's Army Air Forces history (1953) describes it, with the distance to Nagasaki as the Atomic Heritage Foundation timeline and John Correll (2011) give it.",
         sketch=dict(form="NOTE", heading="Field Order No. 16", lines=[
             "Primary: Kokura, \"seat of a vast Army arsenal within which the aiming point was located\"",  # c303
             "Secondary: Nagasaki, \"on the west coast of Kyushu\"",                          # c600
             "Aiming point: \"the Mitsubishi Steel and Arms Works\"",                         # c600
             "\"on the east bank of the Urakami River in the northern arm of the city\"",     # c600
             "Planning summary: the commercial district east of the harbor",                 # c600
             "Nagasaki: \"95 miles to the south\" (Atomic Heritage timeline)",                # c3011
             "\"97 miles to the southwest ... same general direction as Okinawa\" (Correll)", # c3011
         ]), sourceIds=["ibiblio_army_air_forces", "ahf_hiroshima_nagasaki_bombing", "airandspaceforces_near_failure_at"]),
    dict(exhibitId="table_weapon", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="The bomb",
         caption="The Mk-III Fat Man as Carey Sublette's Nuclear Weapons Archive lists it.",
         sketch=dict(form="TABLE", columns=["Item", "Particulars"], rows=[
             ["Type", "Plutonium implosion bomb"],    # c601
             ["Name", "\"Fat Man\", Model 1561"],     # c601
             ["Weight", "10,300 lb"],                 # c601
             ["Width", "60.25 inches"],               # c601
             ["Length", "128 inches"],                # c601
         ]), sourceIds=["nuclearweaponarchive_list_all_us"]),
    dict(exhibitId="note_crew", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="Stations aboard Bockscar",
         caption="The crew as the White Sands Missile Range Museum lists them, with Beser's task in Lane Earns's words (1995) and Barnes's find as C. V. Glines tells it (2018).",
         sketch=dict(form="NOTE", heading="Stations aboard Bockscar", lines=[
             "Cdr Ashworth: weapons commander",                                              # c523
             "Lt Barnes: assistant weaponeer; saw the red light \"flash\"",                   # c523, c3007
             "Capt Beahan: bombardier",                                                      # c523
             "2nd Lt Olivi: third pilot",                                                    # c575
             "M/Sgt Kuharek: flight engineer",                                               # c523
             "S/Sgt Buckley: radar",                                                         # c523
             "1st Lt Beser: that the Japanese \"did not jam the bomb's fuse frequencies\"",   # c586
         ]), sourceIds=W + ["uwosh_reflections_from_above", "airforcetimes_bomb_that_ended"]),
    dict(exhibitId="note_formation", kind="DOCUMENT", provenance="RECONSTRUCTION",
         title="The three strike aircraft",
         caption="From Ashworth's narrative in the Manhattan Engineer District's report (1946) and John Correll's account (2011).",
         sketch=dict(form="NOTE", heading="The formation", lines=[
             "Bockscar: Major Sweeney, with the bomb",                                                    # c522
             "\"About five minutes after our arrival, we were joined by the first of our B-29's\" (Ashworth)",  # c636
             "The Great Artiste: Capt. Bock, \"still rigged with the instrument package it carried at Hiroshima\"",  # c522
             "\"The second, however, failed to arrive\" (Ashworth)",                                       # c636
         ]), sourceIds=["avalon_atomic_bombings_hiroshima_2", "airandspaceforces_near_failure_at", "ibiblio_army_air_forces"]),
]

weather = [
    dict(weatherId="wx_forecast", title="The weather planes' reports, about 08:00", basis="FORECAST",
         sourceIds=W + ["ibiblio_army_air_forces"],
         frames=[
             dict(label="Reported a little after 0900 by the log's clock", systems=[
                 dict(systemId="kokura_cloud", kind="CLOUD", intensity="LIGHT", position=KOKURA, radiusKm=18, label="3/10 low clouds"),
                 dict(systemId="nagasaki_good", kind="FAIR", intensity="MODERATE", position=NAGASAKI, radiusKm=18, label="Nagasaki good"),
             ]),
             dict(label="Forecast", systems=[
                 dict(systemId="kokura_good", kind="FAIR", intensity="MODERATE", position=KOKURA, radiusKm=18, label="Improving"),
                 dict(systemId="nagasaki_cloud", kind="CLOUD", intensity="MODERATE", position=NAGASAKI, radiusKm=22, label="Increasing cloudiness"),
             ]),
         ]),
    dict(weatherId="wx_kokura_smoke", title="Over Kokura: smoke and haze", basis="OBSERVED",
         sourceIds=W + ["avalon_atomic_bombings_hiroshima_2"],
         frames=[dict(label="From about 09:44", systems=[
             dict(systemId="kokura_haze", kind="FOG", intensity="HEAVY", position=KOKURA, radiusKm=9, label="Smoke and haze"),
         ])]),
    dict(weatherId="wx_kokura_cloud_run1", title="The first run: a cloud over the aiming point", basis="OBSERVED",
         sourceIds=["ahf_ray_gallaghers_accounts"],
         frames=[dict(label="First run", systems=[
             dict(systemId="aim_cloud", kind="CLOUD", intensity="LIGHT", position=KOKURA, radiusKm=3, label="A cloud hanging over it"),
         ])]),
    dict(weatherId="wx_kokura_olivi", title="Olivi's diary: seven-tenths cloud", basis="OBSERVED",
         sourceIds=["blog_luck_kokura_22"],
         frames=[dict(label="Over Kokura", systems=[
             dict(systemId="kokura_cloud7", kind="CLOUD", intensity="HEAVY", position=KOKURA, radiusKm=14, label="7/10 clouds coverage"),
         ])]),
]

def ex(eid, *hl):
    e = {"exhibitId": eid}
    if hl: e["highlight"] = list(hl)
    return e

MID = {"center": {"lat": 33.3, "lon": 130.4}, "zoom": 1.2}   # Kokura and Nagasaki both in view, clear of the tray
NAGA_WX = {"center": {"lat": 32.78, "lon": 130.1}, "zoom": 2.2}   # the weather round Nagasaki, clear of the tray
SOUTH = {"center": {"lat": 31.6, "lon": 131.2}, "zoom": 0.8}   # Yakushima and Kyushu together
KOKURA_WX = {"center": {"lat": 33.88, "lon": 131.0}, "zoom": 4}

beats = {
  "ops_kokura": [
    {"exhibit": ex("table_log_kokura", 0), "gesture": {"kind": "MOVE", "refs": [F("site_yakushima"), F("zone_kokura")], "earlier": "09:44", "note": "Initial point, about 09:44"}},
    {"exhibit": ex("table_log_kokura", 1, 2), "focus": ["zone_kokura"], "weather": {"weatherId": "wx_kokura_smoke"}},
    {"exhibit": ex("table_log_kokura", 3), "gesture": {"kind": "CIRCLE", "refs": [F("zone_kokura")], "radiusKm": 5, "note": "Two more runs", "earlier": "since 09:44"}},
    {"exhibit": ex("table_log_kokura", 4), "focus": ["zone_kokura"]},
    {"exhibit": ex("table_log_kokura"), "gesture": {"kind": "POINT", "refs": [F("zone_kokura")], "note": "From a different direction", "earlier": "after the first pass"}},
    {"exhibit": ex("table_log_kokura", 5, 6), "focus": ["zone_flak", "zone_fighters"]},
    {"exhibit": ex("table_log_kokura", 7), "gesture": {"kind": "CIRCLE", "refs": [F("zone_kokura")], "radiusKm": 5, "note": "About 45 minutes"}},
    {"exhibit": ex("note_briefing", 0, 4), "gesture": {"kind": "POINT", "refs": [F("zone_kokura"), F("site_nagasaki")], "note": "First Kokura, then Nagasaki"}, "frame": MID},
    {"exhibit": ex("note_weather_reports", 0, 3, 4), "weather": {"weatherId": "wx_forecast", "frame": 0}, "frame": MID},
    {"exhibit": ex("photo_fat_man_tinian_5aug")},
    {"exhibit": ex("note_crew", 2, 3, 4)},
  ],
  "intel_kokura": [
    {"exhibit": ex("note_targets", 0), "focus": ["zone_kokura"]},
    {"exhibit": ex("note_briefing", 1)},
    {"exhibit": ex("note_weather_reports", 0, 1, 2), "weather": {"weatherId": "wx_forecast"}},
    {"focus": ["zone_kokura"], "weather": {"weatherId": "wx_kokura_cloud_run1"}},
    {"gesture": {"kind": "CIRCLE", "refs": [F("zone_kokura")], "radiusKm": 6, "note": "Broke off", "earlier": "after that pass"}},
    {"focus": ["zone_flak"], "gesture": {"kind": "POINT", "refs": [F("zone_kokura")], "note": "30,000 to 31,000 feet", "earlier": "we went in again"}},
    {"exhibit": ex("table_log_kokura", 4), "focus": ["zone_kokura"]},
    {"focus": ["zone_fighters"], "gesture": {"kind": "POINT", "refs": [F("zone_fighters")], "note": "About ten fighters"}},
    {"exhibit": ex("note_weather_reports", 3), "gesture": {"kind": "POINT", "refs": [F("site_nagasaki")]}, "weather": {"weatherId": "wx_forecast", "frame": 0}, "frame": MID},
  ],
  "intel_nagasaki": [
    {"exhibit": ex("note_briefing", 0), "gesture": {"kind": "POINT", "refs": [F("zone_kokura"), F("site_nagasaki")], "note": "Two targets only"}, "frame": MID},
    {"exhibit": ex("note_targets", 1), "focus": ["site_nagasaki"], "frame": MID},
    {"exhibit": ex("note_targets", 5, 6), "gesture": {"kind": "SPAN", "refs": [F("zone_kokura"), F("site_nagasaki")], "note": "About 95 miles"}, "frame": MID},
    {"exhibit": ex("note_targets", 2), "focus": ["zone_ap_field"]},
    {"exhibit": ex("note_targets", 3), "focus": ["zone_ap_field"]},
    {"exhibit": ex("note_targets", 4), "focus": ["zone_ap_summary"], "gesture": {"kind": "POINT", "refs": [F("zone_ap_field"), F("zone_ap_summary")], "note": "Two aiming points"}},
    {"exhibit": ex("note_weather_reports", 3), "weather": {"weatherId": "wx_forecast", "frame": 0}, "frame": NAGA_WX},
    {"exhibit": ex("note_weather_reports", 3, 4), "weather": {"weatherId": "wx_forecast", "frame": 1}, "frame": NAGA_WX},
    {"exhibit": ex("note_weather_reports", 5), "gesture": {"kind": "POINT", "refs": [F("site_yakushima")], "earlier": "before we left Yakushima"}, "frame": SOUTH},
    {"exhibit": ex("note_briefing", 4), "focus": ["zone_ap_field"]},
  ],
  "log_fuel": [
    {"exhibit": ex("table_fuel", 0, 1), "gesture": {"kind": "POINT", "refs": ["@tinian"], "note": "Tank would not transfer", "earlier": "before take-off"}},
    {"exhibit": ex("table_fuel", 0, 1)},
    {"exhibit": ex("table_fuel", 2)},
    {"exhibit": ex("table_fuel", 3), "gesture": {"kind": "POINT", "refs": [F("site_yakushima")], "note": "30,000 feet", "earlier": "the rendezvous"}},
    {"exhibit": ex("table_fuel", 4), "gesture": {"kind": "POINT", "refs": [F("site_yakushima")], "note": "No more than fifteen minutes"}},
    {"exhibit": ex("table_fuel", 5), "gesture": {"kind": "CIRCLE", "refs": [F("site_yakushima")], "radiusKm": 25, "note": "About three-quarters of an hour", "earlier": "at Yakushima"}},
    {"exhibit": ex("table_fuel", 6), "gesture": {"kind": "MOVE", "refs": [F("site_yakushima"), F("zone_kokura")], "earlier": "since then",
        "then": {"kind": "CIRCLE", "refs": [F("zone_kokura")], "radiusKm": 8, "note": "About 45 minutes"}}},
    {"exhibit": ex("table_fuel", 7)},
    {"exhibit": ex("table_fuel", 8), "gesture": {"kind": "POINT", "refs": [F("site_iwo")], "note": "Out of reach"}},
    {"exhibit": ex("table_fuel", 9), "gesture": {"kind": "POINT", "refs": [F("zone_kokura")], "note": "One more pass"}},
    {"exhibit": ex("note_targets", 6), "gesture": {"kind": "POINT", "refs": [F("site_nagasaki"), "@okinawa"], "note": "Same general direction"}},
    {"exhibit": ex("table_cloud_kokura", 3, 4), "focus": ["zone_kokura"], "weather": {"weatherId": "wx_kokura_olivi"}, "frame": KOKURA_WX},
  ],
  "ops_weapon": [
    {"exhibit": ex("table_weapon", 0, 1, 2)},
    {"exhibit": ex("table_log_outbound", 1)},
    {"exhibit": ex("table_log_outbound", 2)},
    {"exhibit": ex("note_crew", 1)},
    {"exhibit": ex("note_crew", 6)},
    {"exhibit": ex("note_briefing", 5)},
    {"exhibit": ex("note_formation", 1), "gesture": {"kind": "POINT", "refs": [F("site_yakushima")], "note": "First companion joins", "earlier": "at the rendezvous"}},
    {"exhibit": ex("note_formation", 2)},
    {"exhibit": ex("note_formation", 3), "gesture": {"kind": "MOVE", "refs": [F("site_yakushima"), F("zone_kokura")], "note": "Without the second aircraft", "earlier": "from Yakushima"}},
    {"exhibit": ex("note_briefing", 2)},
    {"exhibit": ex("note_briefing", 4), "focus": ["zone_kokura"]},
  ],
}

out = dict(briefingId="nagasaki_1945__american", places=places, exhibits=exhibits, weather=weather, beats=beats)
json.dump(out, open(os.path.join(HERE, "staging.json"), "w"), indent=1, ensure_ascii=False)
print("beats:", {k: len(v) for k, v in beats.items()})
