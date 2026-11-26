"""make_replay.py: writes research/blau_split_1942__german/replay.json. Edit this file, not replay.json.
Run from the repo root: python3 -I research/blau_split_1942__german/make_replay.py ; then npm run stage -- blau_split_1942__german"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
GZ = "research/blau_split_1942__german/gazetteer.md"
NOM = "Nominatim (OpenStreetMap) through `npm run -s fetch`, 2026-11-20: "
P = {}
def pl(key, lat, lon, label, frm): P[key] = {"lat": lat, "lon": lon, "label": label, "from": frm}
def ap(key, lat, lon, label, why): pl(key, lat, lon, label, "approximate: " + why)

pl("rostov", 47.2223, 39.7199, "Rostov", GZ)
pl("tsim", 47.6506, 42.0982, "Tsimlyanskaya", GZ)
pl("oblivskaya", 48.5360, 42.5015, "Oblivskaya", GZ)
pl("kalach", 48.6819, 43.5380, "Kalach", GZ)
pl("stalingrad", 48.7082, 44.5153, "Stalingrad", GZ)
pl("kletskaya", 49.3116, 43.0593, "Kletskaya", GZ)
pl("surovikino", 48.6051, 42.8441, "Surovikino", GZ)
pl("serafimovich", 49.5835, 42.7328, "Serafimovich", GZ)
pl("pavlovsk", 50.4520, 40.1400, "Pavlovsk", GZ)
pl("boguchar", 49.9325, 40.5545, "Boguchar", GZ)
pl("maikop", 44.6062, 40.1041, "Maikop", GZ)
pl("grozny", 43.3197, 45.6934, "Grozny", GZ)
pl("mozdok", 43.7356, 44.6536, "Mozdok", GZ)
pl("krasnodar", 45.0352, 38.9772, "Krasnodar", NOM + "relation 7373058")
pl("armavir", 44.9994, 41.1294, "Armavir", NOM + "relation 3476238")
pl("elbrus", 43.3468, 42.4539, "Mount Elbrus", NOM + "node 281936405 (the eastern summit)")
pl("ordzhonikidze", 43.0246, 44.6821, "Ordzhonikidze", NOM + "relation 8901223 (Vladikavkaz)")
pl("tuapse", 44.0985, 39.0719, "Tuapse", NOM + "relation 3532696")
pl("vertyachy", 48.9445, 43.9107, "Vertyachy", "the STALINGRAD basemap's places (OpenStreetMap)")
pl("kazanskaya", 49.7940, 41.1390, "Kazanskaya", "research/stalingrad_city_1942__german/gazetteer.md")
pl("volga_north", 48.8345, 44.6369, "The Volga north of Stalingrad", "research/stalingrad_city_1942__german/gazetteer.md (Spartakovka and Rynok); the claim says only 'north of the city'")
ap("s62_bend", 48.96, 42.95, "Don bend", "the briefing's own plot of the 62nd Army in the great bend (claim c262: Kletskaya to Surovikino)")
ap("a17_0", 47.45, 39.25, "North-west of Rostov", "claim c244 puts the western divisions thirty kilometres north-west of Rostov")
ap("pz1_0", 47.62, 40.20, "North-east of Rostov", "set off the gazetteer point for Rostov; the sources give no nearer place")
ap("a17_rostov", 47.25, 39.56, "Rostov", "beside the gazetteer point, so two armies are not drawn on one spot")
ap("pz1_rostov", 47.31, 39.92, "Rostov", "beside the gazetteer point, so two armies are not drawn on one spot")
ap("a6_spear", 48.63, 43.15, "Before Kalach", "west of the gazetteer point for Kalach; the claims say only 'the Kalach spearhead'")
ap("a6_back", 48.57, 42.72, "On the Chir", "between Oblivskaya and Surovikino (gazetteer)")
ap("pz4_turn", 47.95, 43.35, "Toward Stalingrad", "on the way from Tsimlyanskaya to Stalingrad; the claim gives the direction only")
ap("klukhor", 43.25, 41.86, "Klukhor Pass", "thirty miles west of Mount Elbrus (claim rp_elbrus), measured from the Nominatim point for Elbrus")
ap("oilfields", 44.20, 40.35, "Maikop oilfields", "south of the town, for the lettering only; the claims place the fields only 'round Maikop'")
ap("s62_n", 48.80, 44.60, "Stalingrad", "the river bank in the city; a drawn line")
ap("s62_s", 48.69, 44.50, "Stalingrad", "the river bank in the city; a drawn line")
ap("a6_kalach", 48.72, 43.42, "Kalach", "just west of the gazetteer point for Kalach")
ap("a6_city", 48.735, 44.43, "Stalingrad", "the western edge of the city, set off the gazetteer point")
ap("s62_city", 48.725, 44.535, "Stalingrad", "the river bank in the city, set off the gazetteer point")
ap("tuapse_road", 44.33, 39.60, "Maikop-Tuapse road", "between the points for Maikop and Tuapse; the claim gives the road and the distance only")
ap("hu_n", 51.35, 39.25, "South of Voronezh", "the Don south of Voronezh (gazetteer); claim c117 says only 'south of Voronezh'")
ap("hu_0", 51.05, 39.70, "Hungarian Second Army", "the briefing's own plot of the Hungarian sector")
ap("ro_w", 49.75, 41.40, "South-east of Kazanskaya", "claim rp_rom3: 'about the bend of the Don south-east of Kazanskaya'")
ap("ro_0", 49.50, 42.20, "Romanian Third Army", "midway along its front")
ap("air_0", 48.75, 43.60, "VIII Air Corps", "for the drawing only")
ap("cam_rostov", 47.9, 41.6, "The lower Don", "for the camera only")
ap("cam_cauc", 44.5, 42.4, "The Caucasus", "for the camera only")
ap("cam_volga", 48.85, 43.6, "Don and Volga", "for the camera only")
ap("cam_all", 47.2, 42.3, "The southern front", "for the camera only")
ap("cam_don", 49.6, 41.8, "The Don flank", "for the camera only")

def at(k): return "@" + k
def ev(kind, **kw):
    e = {"kind": kind}
    for k, v in kw.items():
        if k in ("to", "at", "frm"): e["from" if k == "frm" else k] = at(v)
        elif k in ("via",): e[k] = [at(x) for x in v]
        elif k == "front": e[k] = [at(v[0]), at(v[1])]
        else: e[k] = v
    return e
def shot(text, claims, events, caveat=None, advice=None, tally=None, frame=None):
    s = {"text": text}
    if caveat: s["caveat"] = caveat
    s["claims"] = claims
    if frame: s["frame"] = {"center": at(frame[0]), "spanKm": frame[1]}
    s["events"] = events
    if advice: s["advice"] = dict(zip(("advisorRole", "nodeId", "said", "verdict"), advice))
    if tally: s["tally"] = [dict(zip(("label", "value", "allegiance"), t)) for t in tally]
    return s
def force(fid, label, alleg, kind, claims, position=None, front=None, strength=None, counted=None, featureId=None):
    f = {"forceId": fid, "label": label, "allegiance": alleg, "kind": kind}
    if strength: f["strength"] = strength
    if counted: f["counted"] = counted
    if position: f["position"] = at(position)
    if front: f["front"] = [at(front[0]), at(front[1])]
    if featureId: f["featureId"] = featureId
    f["claims"] = claims
    return f

forces = [
 force("a17", "Seventeenth Army", "FRIENDLY", "INFANTRY", ["c029", "c244"], position="a17_0"),
 force("pz1", "First Panzer Army", "FRIENDLY", "ARMOUR", ["c029", "c110"], position="pz1_0", featureId="zone_rostov"),
 force("pz4", "Fourth Panzer Army", "FRIENDLY", "ARMOUR", ["c237", "rp_4pz"], position="tsim", featureId="unit_4pz"),
 force("a6", "Sixth Army", "FRIENDLY", "INFANTRY", ["c237", "c246"], position="oblivskaya", featureId="unit_6a"),
 force("mtn", "XXXXIX Mountain Corps", "FRIENDLY", "INFANTRY", ["rp_elbrus"]),
 force("air", "VIII Air Corps", "FRIENDLY", "AIRCRAFT", ["c171"]),
 force("hu2", "Hungarian Second Army", "FRIENDLY", "INFANTRY", ["c117", "c256"], position="hu_0", front=("hu_n", "pavlovsk"), featureId="zone_hungarians"),
 force("it8", "Italian Eighth Army", "FRIENDLY", "INFANTRY", ["c117", "c256"], featureId="route_italians"),
 force("ro3", "Romanian Third Army", "FRIENDLY", "INFANTRY", ["rp_rom3", "c253"], strength=8, counted="divisions"),
 force("s62", "Soviet 62nd Army", "ENEMY", "INFANTRY", ["c262", "c335"], position="s62_bend", front=("kletskaya", "surovikino")),
 force("sguns", "Soviet guns and mortars", "ENEMY", "ARTILLERY", ["c333"], strength=3500, counted="guns and mortars"),
]

scenes = [
 {"title": "Directive 45", "when": "23 to 26 July 1942", "light": "DAY", "frame": {"center": at("cam_rostov"), "spanKm": 560}, "shots": [
  shot("On the twenty-third of July First Panzer and Seventeenth Armies drove into Rostov. That day Hitler signed Directive 45, against the view of his Chief of the General Staff: Army Group A to the Caucasus oil, Army Group B to Stalingrad, both at once.",
       ["c029", "c236", "c012", "c013"],
       [ev("MOVE", force="a17", to="a17_rostov"), ev("MOVE", force="pz1", to="pz1_rostov"), ev("NOTE", at="rostov", text="Entered 23 July", start=0.5),
        ev("HOLD", force="pz4"), ev("HOLD", force="a6")],
       caveat="Ziemke and Bauer have Rostov secured during the 23rd; the Army High Command's daily reports still record mopping up on the 25th. 'Against the view of the Chief of the General Staff' is Hillgruber's wording, in his introduction to the war diary of the Armed Forces High Command. The directive reached the army groups on the 25th."),
  shot("Three of his four armies now pointed south, and only Sixth Army at Stalingrad. Round Rostov twenty divisions stood within fifty miles, most with nothing useful to do.",
       ["c237", "c115"],
       [ev("HOLD", force="a17"), ev("HOLD", force="pz1"), ev("NOTE", at="rostov", text="Twenty divisions, 25 July"), ev("NOTE", at="tsim", text="Fourth Panzer Army: also for the Caucasus")],
       caveat="The count of armies is Hillgruber's; the twenty divisions on 25 July are Ziemke and Bauer's.",
       advice=("OPS", "ops_rostov", "The Rostov area is crammed with armour that has nothing to do", "BORNE_OUT")),
  shot("Sixth Army paid at once. On the twenty-fourth its panzer corps ran out of fuel, and on the twenty-sixth Paulus pulled back his spearhead before Kalach: half his daily supply tonnage was going to Army Group A.",
       ["c053", "c175"],
       [ev("MOVE", force="a6", to="a6_spear", start=0, end=0.45), ev("NOTE", at="a6_spear", text="Out of fuel, 24 July", start=0.4),
        ev("MOVE", force="a6", to="a6_back", pace="WITHDRAW", start=0.6, end=1), ev("HOLD", force="s62")],
       caveat="Ziemke and Bauer, from Sixth Army's records. The corps was XIV Panzer Corps.",
       advice=("LOGISTICS", "log_fuel", "the divisions can go on only after fuel is delivered", "BORNE_OUT")),
  shot("And the enemy was not finished. The Stavka had formed a Stalingrad Front on the twelfth of July, and its Sixty-second Army stood in the great bend of the Don.",
       ["c335", "c262"],
       [ev("HOLD", force="s62"), ev("NOTE", at="stalingrad", text="Stalingrad Front, formed 12 July"), ev("NOTE", at="s62_bend", text="62nd Army")],
       caveat="The 62nd Army's line, Kletskaya to Surovikino, is Vasilevsky's.",
       advice=("INTEL", "intel_fho", "agent reports on intensive enemy preparations to protect Stalingrad", "BORNE_OUT")),
 ]},
 {"title": "The oil", "when": "1 August to 10 September 1942", "light": "DAY", "frame": {"center": at("cam_cauc"), "spanKm": 760}, "shots": [
  shot("South of the Don the pursuit ran fast. But in the first days of August Fourth Panzer Army was turned away toward Stalingrad, and Army Group A went on with two armies and one real problem: fuel.",
       ["rp_4pz", "c237"],
       [ev("MOVE", force="pz4", to="pz4_turn"), ev("MOVE", force="pz1", to="armavir"), ev("NOTE", at="pz4_turn", text="Fourth Panzer Army, to Army Group B", start=0.5)],
       caveat="Ziemke and Bauer: in the first week of August the army group's one real problem was to get enough gasoline and diesel oil. The track to Armavir is drawn; the sources give First Panzer Army a bridgehead on the Kuban by the 5th.",
       frame=("cam_all", 900)),
  shot("On the ninth of August First Panzer Army passed through Maikop, steered night and day by the flames of burning refineries and tank farms, while Seventeenth Army took Krasnodar. In the oilfields the equipment above ground was thoroughly wrecked.",
       ["c160", "rp_krasnodar"],
       [ev("MOVE", force="pz1", to="maikop", start=0, end=0.7), ev("MOVE", force="a17", to="krasnodar", start=0, end=0.7), ev("BURN", at="maikop"), ev("NOTE", at="maikop", text="Maikop, 9 August", start=0.7)],
       caveat="Ziemke and Bauer date Krasnodar to the 9th; the Army High Command's report has only its western part taken that day and the war diary has the city fall on the 10th. The wells themselves were not on fire."),
  shot("Ten days later the army's quartermaster reported every well destroyed or filled with concrete. There would be no new oil within a year.",
       ["c252"],
       [ev("BURN", at="maikop"), ev("HOLD", force="pz1"), ev("NOTE", at="oilfields", text="No oil within a year")],
       caveat="A preliminary report of Seventeenth Army's quartermaster, 19 August, in the war diary of the Armed Forces High Command; it adds that a stock of crude oil was found in tanks left standing.",
       tally=[("Maikop oil wells", "all destroyed or filled with concrete", "FRIENDLY")]),
  shot("Mountain troops climbed into the passes west of Elbrus, and on the twenty-first of August a party planted the swastika flag on its summit.",
       ["rp_elbrus"],
       [ev("ENTER", force="mtn", to="klukhor", frm="armavir", start=0, end=0.7), ev("NOTE", at="elbrus", text="Flag on the summit, 21 August", start=0.6)],
       caveat="Ziemke and Bauer. The corps reached the Klukhor Pass, thirty miles west of Elbrus, four days after it set out on the 12th."),
  shot("First Panzer Army, always pinched for fuel, reached Mozdok on the Terek on the twenty-fourth. Next day it gave up the road to Grozny by Ordzhonikidze: there was not enough fuel for the tanks.",
       ["c162", "c164"],
       [ev("MOVE", force="pz1", to="mozdok", via=["armavir"], start=0, end=0.75), ev("NOTE", at="grozny", text="Grozny: not reached", start=0.75), ev("NOTE", at="mozdok", text="24 August", start=0.75)],
       caveat="Ziemke and Bauer, from Army Group A's records. The army began regrouping for a frontal attack across the Terek at Mozdok."),
  shot("Field Marshal List reported that his operations had lost their fluidity. On the ninth of September Hitler had him told to resign.",
       ["c163", "c168"],
       [ev("HOLD", force="pz1"), ev("HOLD", force="a17"), ev("HOLD", force="mtn"), ev("NOTE", at="armavir", text="Army Group A: 'lost their fluidity'")],
       caveat="List's summary followed a conference at Armavir on 24 August. Keitel carried Hitler's message to Halder on the 9th; List withdrew from his command next morning."),
 ]},
 {"title": "The Volga", "when": "7 August to 6 October 1942", "light": "DAY", "frame": {"center": at("cam_volga"), "spanKm": 230}, "shots": [
  shot("On the Don, Sixth Army struck again on the seventh of August. Two panzer corps met behind Kalach and trapped the main body of the Sixty-second Army: nearly fifty thousand prisoners.",
       ["rp_kalach"],
       [ev("MOVE", force="a6", to="a6_kalach", pace="CHARGE", start=0, end=0.5), ev("CLASH", forces=["a6", "s62"], start=0.4, end=0.8),
        ev("LOSS", force="s62", severity="RUINOUS", start=0.5, end=0.8), ev("MOVE", force="s62", to="s62_city", front=("s62_n", "s62_s"), pace="WITHDRAW", start=0.8, end=1), ev("HOLD", force="pz4")],
       caveat="Ziemke and Bauer; the pocket took four more days to clear. The war diary of the Armed Forces High Command counts 57,000 prisoners from the 62nd and First Tank Armies together. What was left of the 62nd Army fell back on Stalingrad; its track is drawn.",
       tally=[("Soviet prisoners at Kalach", "nearly 50,000", "ENEMY")]),
  shot("On the twenty-first the infantry crossed the Don at Vertyachy. Two days later the tanks drove thirty-six miles in twelve hours, behind a thousand tons of bombs, and stood on the Volga north of Stalingrad.",
       ["rp_vertyachiy", "c171"],
       [ev("MOVE", force="a6", to="vertyachy", start=0, end=0.4), ev("ENTER", force="air", to="air_0", start=0.3, end=0.5),
        ev("FIRE", force="air", at="stalingrad", weapon="BOMBS", start=0.5, end=0.9), ev("MOVE", force="a6", to="volga_north", pace="CHARGE", start=0.5, end=1),
        ev("NOTE", at="volga_north", text="The Volga, 23 August", start=0.9)],
       caveat="Ziemke and Bauer. The infantry was LI Corps, the tanks XIV Panzer Corps; the bombs were VIII Air Corps's for the day."),
  shot("On the thirteenth of September the assault on the city began. Next day the Germans had the main railway station by 12:00 and reached the Volga at 15:00.",
       ["rp_city"],
       [ev("LEAVE", force="air", to="kalach", start=0, end=0.3), ev("MOVE", force="a6", to="a6_city", start=0, end=0.5), ev("CLASH", forces=["a6", "s62"], start=0.5, end=1),
        ev("NOTE", at="stalingrad", text="13 September: into the city", start=0.4)],
       caveat="Ziemke and Bauer. On the 13th the attack came from the north-west toward Mamai Hill; on the 14th LI Corps drove into the centre.",
       frame=("stalingrad", 90)),
  shot("It did not end. On the sixth of October the attack had to be suspended: the average battalion was down to three officers, eleven non-commissioned officers and sixty-two men.",
       ["rp_battalions"],
       [ev("CLASH", forces=["a6", "s62"], start=0, end=0.5), ev("LOSS", force="a6", severity="HEAVY", start=0.3, end=0.7), ev("HOLD", force="s62"),
        ev("NOTE", at="stalingrad", text="6 October: attack suspended", start=0.5)],
       caveat="Sixth Army's war diary for 6 October, as Ziemke and Bauer quote it.",
       frame=("stalingrad", 90),
       tally=[("Average German battalion, 6 October", "3 officers, 11 NCOs, 62 men", "FRIENDLY")]),
 ]},
 {"title": "Short of both", "when": "23 September to 19 November 1942", "light": "DAY", "frame": {"center": at("cam_all"), "spanKm": 950}, "shots": [
  shot("In the Caucasus, Seventeenth Army set out for Tuapse on the twenty-third of September, thirty miles off. After the fourth of November rain and snow brought both sides there to a full stop.",
       ["rp_tuapse"],
       [ev("MOVE", force="a17", to="tuapse_road", via=["maikop"], start=0, end=0.6), ev("NOTE", at="tuapse", text="Tuapse: not reached", start=0.6)],
       caveat="Ziemke and Bauer. Thirty miles is the straight line from the start of the advance on the Maikop to Tuapse road; where the army stood when the weather stopped it is drawn approximately.",
       frame=("cam_cauc", 760)),
  shot("Before Grozny, First Panzer Army's march was in abeyance but not abandoned. In Stalingrad, at the end of October, the Sixty-second Army still held two small bridgeheads on the west bank.",
       ["c170", "rp_bridgeheads"],
       [ev("HOLD", force="pz1"), ev("CLASH", forces=["a6", "s62"]), ev("NOTE", at="grozny", text="'In abeyance but not abandoned'"), ev("NOTE", at="stalingrad", text="Two Soviet bridgeheads")],
       caveat="'In abeyance but not abandoned' is Ziemke and Bauer's phrase for the march on Grozny when Operations Order No. 1 was issued on 14 October. The bridgeheads were about half a mile deep."),
  shot("Behind both drives ran the Don, and it had been handed to the allies: Hungarians below Voronezh, then Italians. From the tenth of October the Romanian Third Army held the stretch west of Kletskaya, eight divisions on a hundred and fifty kilometres.",
       ["c117", "c256", "c005", "rp_rom3", "c253"],
       [ev("HOLD", force="hu2"), ev("ENTER", force="it8", to="boguchar", front=("pavlovsk", "kazanskaya"), start=0, end=0.5),
        ev("ENTER", force="ro3", to="ro_0", front=("ro_w", "kletskaya"), start=0.4, end=0.9)],
       caveat="The allied sectors are Hillgruber's, in the war diary of the Armed Forces High Command: nineteen kilometres to a Romanian division. The Italian line is drawn between the Hungarian and Romanian sectors; its ends are approximate.",
       frame=("cam_don", 520),
       tally=[("Romanian Third Army", "8 divisions on 150 km of the Don", "FRIENDLY")]),
  shot("On the nineteenth of November three thousand five hundred Soviet guns and mortars opened on the Romanians. Neither the oil nor the city on the Volga had been won.",
       ["c333", "c170", "rp_bridgeheads", "c252"],
       [ev("ENTER", force="sguns", to="serafimovich", start=0, end=0.2), ev("FIRE", force="sguns", target="ro3", weapon="ARTILLERY", start=0.2, end=1),
        ev("NOTE", at="serafimovich", text="19 November", start=0.2), ev("HOLD", force="ro3")],
       caveat="Ziemke and Bauer for the guns. What followed is another briefing's story.",
       frame=("cam_don", 520),
       advice=("OPS", "ops_rostov", "Directive Forty-one said our aims could be achieved only one at a time.", "UNHEEDED"),
       tally=[("Soviet guns and mortars, 19 November", "3,500", "ENEMY")]),
 ]},
]

replay = {
 "title": "Two roads from Rostov",
 "otherwise": {"text": "History records a different order. On the twenty-third of July 1942 Hitler issued Directive 45 and sent both army groups forward at once, Army Group A for the oil of the Caucasus and Army Group B for Stalingrad and the Volga. He held that the campaign's broad objectives had been largely achieved, and that only weak enemy forces had escaped across the Don.",
               "claims": ["c236", "c012", "c013", "c007", "c008"]},
 "forces": forces,
 "scenes": scenes,
 "result": {"text": "Maikop's oilfields were taken wrecked, Grozny and Tuapse were never reached, and Stalingrad was still being fought for when the Soviet guns opened on the Don flank on 19 November 1942.",
            "claims": ["c160", "c252", "c170", "rp_tuapse", "rp_bridgeheads", "c333"]},
}
json.dump({"briefingId": "blau_split_1942__german", "places": P, "replay": replay}, open(os.path.join(HERE, "replay.json"), "w"), indent=1, ensure_ascii=False)
n = sum(len(s["shots"]) for s in scenes); w = sum(len(x["text"].split()) for s in scenes for x in s["shots"])
print(n, "shots,", w, "words")
