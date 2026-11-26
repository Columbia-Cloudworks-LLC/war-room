"""make_replay.py: writes research/stalingrad_city_1942__german/replay.json. Edit this file, not replay.json.
Run from the repo root: python3 -I research/stalingrad_city_1942__german/make_replay.py ; then npm run stage -- stalingrad_city_1942__german"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
GZ = "research/stalingrad_city_1942__german/gazetteer.md"
GAZ = "npm run -s gaz -- find STALINGRAD (OpenStreetMap, 2026-11-20): "
P = {}
def pl(key, lat, lon, label, frm): P[key] = {"lat": lat, "lon": lon, "label": label, "from": frm}
def ap(key, lat, lon, label, why): pl(key, lat, lon, label, "approximate: " + why)


pl("tractor", 48.802034, 44.606518, "Tractor Factory", GZ)
pl("barrikady", 48.776872, 44.575399, "Barrikady gun factory", GZ)
pl("redoct", 48.763022, 44.560070, "Red October works", GZ)
pl("mamai", 48.742416, 44.536936, "Mamai Hill", GZ)
pl("spart_st", 48.818777, 44.606923, "Spartakovka", GZ + " (Spartanovka station, node/2492812434)")
pl("rynok", 48.834536, 44.636933, "Rynok and Spartakovka", GZ)
pl("lyud", 48.773288, 44.586458, "Lyudnikov's Island", GAZ + "node/6396905122, the memorial 'forward edge of the 138th Division's defence. Lyudnikov's Island'")
pl("serafimovich", 49.58353, 42.732782, "Serafimovich", GZ)
pl("kalach", 48.681876, 43.538, "Kalach", GZ)
pl("sguns_0", 48.77, 44.68, "East bank", GZ + " (the briefing's own zone for the artillery east of the Volga)")
BANK = "approximate: the west bank, laid between the south end of the Denezhnaya Volozhka channel (OpenStreetMap way/622464149), the Lyudnikov's Island memorial on the bank (node/6396905122) and the mouth of the Mokraya Mechetka; a reconstruction"
pl("bank_s", 48.7310, 44.5510, "Volga bank", BANK)
pl("bank_lazur", 48.7404, 44.5680, "Volga bank", BANK)
pl("bank_ro", 48.7625, 44.5800, "Volga bank", BANK)
pl("bank_barr", 48.7740, 44.5895, "Volga bank", BANK)
pl("bank_brick", 48.7900, 44.6130, "Volga bank", BANK)
pl("bank_tractor", 48.8025, 44.6310, "Volga bank", BANK)
pl("bank_mech", 48.8120, 44.6450, "Mouth of the Mechetka", BANK)
ap("brick", 48.7895, 44.6020, "Brickworks", "between the Tractor Factory and the gun factory, near the bank, in the order claim c129 gives the works; no source consulted fixes it nearer")
ap("lazur", 48.7520, 44.5540, "Lazur chemical plant", "between the Red October works and Mamai Hill, in the order claim c129 gives the works; no source consulted fixes it nearer")
ap("cp", 48.7778, 44.5915, "Chuikov's command post", "on the bank east of the gun factory (claim rp_cp: dug into the cliff above the Volga east of the gun factory)")
ap("pz14_0", 48.8030, 44.5760, "West of the Tractor Factory", "set off the gazetteer point; the sources give the start line no nearer")
ap("pz14_0a", 48.8085, 44.5770, "", "end of a drawn line")
ap("pz14_0b", 48.7980, 44.5750, "", "end of a drawn line")
ap("d305_0", 48.8130, 44.5790, "Workers' settlement", "north-west of the Tractor Factory: the 305th attacked on the panzer division's left (claim rp_day1)")
ap("xiv_0", 48.8370, 44.5950, "West of Spartakovka", "the hills west of Spartakovka, set off the station point")
ap("li_0", 48.7700, 44.5480, "LI Corps", "west of the works; a drawn line")
ap("li_a", 48.7840, 44.5590, "", "end of a drawn line")
ap("li_b", 48.7560, 44.5390, "", "end of a drawn line")
ap("s_tr_0", 48.8020, 44.6100, "Tractor Factory", "in the works, beside the gazetteer point")
ap("s_tr_a", 48.8075, 44.6090, "", "end of a drawn line")
ap("s_tr_b", 48.7965, 44.6040, "", "end of a drawn line")
ap("s_ba_0", 48.7772, 44.5790, "Barrikady", "in the works, beside the gazetteer point")
ap("s_ba_a", 48.7830, 44.5850, "", "end of a drawn line")
ap("s_ba_b", 48.7715, 44.5730, "", "end of a drawn line")
ap("s_ro_0", 48.7610, 44.5650, "Red October", "in the works, beside the gazetteer point")
ap("s_ro_a", 48.7690, 44.5720, "", "end of a drawn line")
ap("s_ro_b", 48.7500, 44.5540, "", "end of a drawn line")
ap("s_no_0", 48.8280, 44.6380, "Rynok and Spartakovka", "beside the gazetteer point")
ap("pz14_1", 48.8025, 44.5995, "Tractor Factory", "the western edge of the works")
ap("d305_1", 48.8105, 44.5990, "Workers' settlement", "north of the works")
ap("pz14_2", 48.8020, 44.6050, "Tractor Factory", "inside the works")
ap("d305_2", 48.8100, 44.6200, "Toward the Mechetka", "north of the works, toward the river")
ap("pz14_3", 48.8015, 44.6270, "Volga, east of the Tractor Factory", "just short of the bank east of the works (claim c154)")
ap("s_tr_1", 48.7900, 44.6090, "Brickworks", "the bank at the brickworks")
ap("pz14_4", 48.7935, 44.6040, "Brickworks", "just north of the brickworks point")
ap("d305_3", 48.8105, 44.6320, "Mechetka", "the south bank of the Mokraya Mechetka near its mouth")
ap("xiv_1", 48.8220, 44.5990, "Western edge of Spartakovka", "west of the Spartanovka station point (claim rp_cp)")
ap("ferry_e", 48.7700, 44.6480, "East bank landing", "the far bank opposite the gun factory; no source consulted fixes the landing stages")
ap("ferry_mid", 48.7730, 44.6150, "Volga", "mid-river")
ap("ferry_w", 48.7745, 44.5905, "West bank landing", "the bank below the gun factory; no source consulted fixes the landing stages")
ap("s138_e", 48.7690, 44.6560, "East bank", "the far bank opposite the gun factory")
ap("s138_1", 48.7815, 44.5870, "North of the Barrikady", "claim c234: into the fight north of the works")
ap("pz14_5", 48.7815, 44.5790, "Barrikady", "the north edge of the gun factory")
ap("d305_4", 48.7800, 44.5710, "Barrikady", "the north-west edge of the gun factory")
ap("pz14_6", 48.7775, 44.5800, "Barrikady", "inside the gun factory")
ap("d305_5", 48.7755, 44.5740, "Barrikady", "inside the gun factory")
ap("s_ba_1", 48.7680, 44.5820, "Bank below the Barrikady", "the bank between the gun factory and Red October: the 'tail' of the bridgehead (claim c127)")
ap("d79_e", 48.7660, 44.5400, "West of Red October", "for the drawing only")
ap("d79_1", 48.7640, 44.5540, "Red October", "the western edge of the works")
ap("d79_2", 48.7632, 44.5620, "Red October", "inside the works")
ap("ferry_ro", 48.7600, 44.5790, "West bank landing", "the bank below Red October; no source consulted fixes the landing stages")
ap("ferry_e2", 48.7560, 44.6300, "East bank landing", "the far bank opposite Red October")
ap("xiv_2", 48.8225, 44.6150, "Spartakovka", "east of the Spartanovka station point")
ap("pio_e", 48.7790, 44.5650, "West of the Barrikady", "for the drawing only")
ap("pio_1", 48.7762, 44.5830, "East of the Barrikady", "between the works and the bank")
ap("pio_2", 48.7708, 44.5868, "Bank south of Lyudnikov's Island", "claim c242: the Germans reached the Volga south of the plant")
ap("p1a", 48.8070, 44.5990, "p1a", "end of a drawn line; the formation is a reconstruction")
ap("p1b", 48.7980, 44.5980, "p1b", "end of a drawn line; the formation is a reconstruction")
ap("p2a", 48.8060, 44.6055, "p2a", "end of a drawn line; the formation is a reconstruction")
ap("p2b", 48.7980, 44.6045, "p2b", "end of a drawn line; the formation is a reconstruction")
ap("p3a", 48.8005, 44.6120, "p3a", "end of a drawn line; the formation is a reconstruction")
ap("p3b", 48.8015, 44.6270, "p3b", "end of a drawn line; the formation is a reconstruction")
ap("p4a", 48.7935, 44.5920, "p4a", "end of a drawn line; the formation is a reconstruction")
ap("p4b", 48.7935, 44.6040, "p4b", "end of a drawn line; the formation is a reconstruction")
ap("p5a", 48.7815, 44.5730, "p5a", "end of a drawn line; the formation is a reconstruction")
ap("p5b", 48.7815, 44.5850, "p5b", "end of a drawn line; the formation is a reconstruction")
ap("p6a", 48.7775, 44.5760, "p6a", "end of a drawn line; the formation is a reconstruction")
ap("p6b", 48.7775, 44.5840, "p6b", "end of a drawn line; the formation is a reconstruction")
ap("t1a", 48.7915, 44.6120, "t1a", "end of a drawn line; the formation is a reconstruction")
ap("t1b", 48.7880, 44.6050, "t1b", "end of a drawn line; the formation is a reconstruction")
ap("b1a", 48.7705, 44.5845, "b1a", "end of a drawn line; the formation is a reconstruction")
ap("b1b", 48.7655, 44.5795, "b1b", "end of a drawn line; the formation is a reconstruction")
ap("r1a", 48.7625, 44.5765, "r1a", "end of a drawn line; the formation is a reconstruction")
ap("r1b", 48.7515, 44.5655, "r1b", "end of a drawn line; the formation is a reconstruction")
ap("pz14_4w", 48.7935, 44.5980, "Brickworks", "just north-west of the brickworks point")
ap("s_ro_1", 48.7570, 44.5710, "Bank below Red October", "between the works and the bank (claim c127)")
ap("cam_n", 48.8060, 44.6050, "Tractor Factory", "for the camera only")
ap("cam_b", 48.7800, 44.5900, "Barrikady", "for the camera only")
ap("cam_ro", 48.7650, 44.5700, "Red October", "for the camera only")
ap("cam_all", 48.7880, 44.5950, "The factory district", "for the camera only")
ap("cam_don", 49.1500, 43.7000, "Don and Volga", "for the camera only")
for k in list(P):
    if P[k]["label"] == "": P[k]["label"] = k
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
 force("pz14", "14th Panzer Division", "FRIENDLY", "ARMOUR", ["c012", "c153"], position="pz14_0", front=("pz14_0a", "pz14_0b")),
 force("d305", "305th Infantry Division", "FRIENDLY", "INFANTRY", ["c012", "rp_day1"], position="d305_0"),
 force("xiv", "XIV Panzer Corps", "FRIENDLY", "ARMOUR", ["c118", "rp_cp"], position="xiv_0"),
 force("li", "LI Corps, factory front", "FRIENDLY", "INFANTRY", ["c118", "c129"], position="li_0", front=("li_a", "li_b")),
 force("d79", "79th Infantry Division", "FRIENDLY", "INFANTRY", ["c161", "c304"]),
 force("pio", "Pioneer battalions", "FRIENDLY", "INFANTRY", ["c135", "rp_nov11"], strength=5, counted="battalions"),
 force("s_tr", "62nd Army, Tractor Factory sector", "ENEMY", "INFANTRY", ["c153", "c154"], position="s_tr_0", front=("s_tr_a", "s_tr_b"), featureId="site_tractor"),
 force("s_ba", "62nd Army, Barrikady", "ENEMY", "INFANTRY", ["c124", "c127"], position="s_ba_0", front=("s_ba_a", "s_ba_b"), featureId="site_barrikady"),
 force("s_ro", "62nd Army, Red October", "ENEMY", "INFANTRY", ["c161", "c127"], position="s_ro_0", front=("s_ro_a", "s_ro_b"), featureId="site_red_october"),
 force("s_no", "62nd Army, Rynok and Spartakovka", "ENEMY", "INFANTRY", ["c127", "c118"], position="s_no_0", featureId="zone_spartakovka"),
 force("s138", "138th Rifle Division", "ENEMY", "INFANTRY", ["c232", "c234", "c242"]),
 force("ferry", "Volga ferries", "ENEMY", "TRANSPORT", ["c234", "c167", "rp_oct24"]),
 force("sguns", "Soviet heavy artillery", "ENEMY", "ARTILLERY", ["c131", "c082"], position="sguns_0", featureId="zone_artillery"),
]

ground = {
 "note": "The works stand at their gazetteer points (OpenStreetMap), in the order Ziemke and Bauer give them along the river. The brickworks, the Lazur plant and Chuikov's command post are placed only by that order and by their words, and are approximate. The bank is the west bank of the near channel, drawn through three charted points; the chart's own line for the Volga is the main channel beyond the islands. A reconstruction.",
 "claims": ["c129", "rp_cp", "c242"],
 "marks": [
  {"shape": "LINE", "points": [at("bank_s"), at("bank_lazur"), at("bank_ro"), at("bank_barr"), at("bank_brick"), at("bank_tractor"), at("bank_mech")], "label": "West bank of the Volga (approximate)"},
  {"shape": "POINT", "points": [at("tractor")], "label": "Tractor Factory"},
  {"shape": "POINT", "points": [at("brick")], "label": "Brickworks (approximate)"},
  {"shape": "POINT", "points": [at("barrikady")], "label": "Barrikady gun factory"},
  {"shape": "POINT", "points": [at("redoct")], "label": "Red October works"},
  {"shape": "POINT", "points": [at("lazur")], "label": "Lazur chemical plant (approximate)"},
  {"shape": "POINT", "points": [at("mamai")], "label": "Mamai Hill"},
  {"shape": "POINT", "points": [at("cp")], "label": "Chuikov's command post, 15 October (approximate)", "allegiance": "ENEMY"},
 ],
}

scenes = [
 {"title": "The Tractor Factory", "when": "14 October 1942, from 07:30", "light": "DAY", "frame": {"center": at("cam_n"), "spanKm": 5}, "shots": [
  shot("Paulus did not wait for the Seventy-Ninth Division or the ammunition trains. At 07:30 on the fourteenth of October his Fifty-First Corps attacked the Tractor Factory, in light rain.",
       ["c073", "c304", "c203", "rp_day1"],
       [ev("MOVE", force="pz14", to="pz14_1", front=("p1a", "p1b"), pace="CHARGE"), ev("MOVE", force="d305", to="d305_1", pace="CHARGE"), ev("HOLD", force="s_tr"), ev("HOLD", force="xiv")],
       caveat="The hour is the Army High Command's report; the light rain is Ziemke and Bauer's, from Sixth Army's records."),
  shot("By 10:00 the tanks and panzer grenadiers of the Fourteenth Panzer Division were inside the works. On their left the 305th pushed through the workers' settlement toward the river beyond, and by afternoon the panzers' right had reached the brickworks.",
       ["c153", "rp_day1"],
       [ev("MOVE", force="pz14", to="pz14_2", front=("p2a", "p2b"), start=0, end=0.4), ev("CLASH", forces=["pz14", "s_tr"], start=0.3, end=1), ev("LOSS", force="s_tr", severity="HEAVY"),
        ev("MOVE", force="d305", to="d305_2", start=0.3, end=1), ev("NOTE", at="tractor", text="Entered by 10:00", start=0.3)],
       caveat="Ziemke and Bauer. Their 'Gorodishche River' is the Mokraya Mechetka of the chart."),
 ]},
 {"title": "Cut in two", "when": "15 October 1942", "light": "DAY", "frame": {"center": at("cam_n"), "spanKm": 6}, "shots": [
  shot("The division fought on through the night. By 07:00 a panzer grenadier regiment stood on the Volga east of the factory, and the Sixty-second Army's bridgehead was cut in two.",
       ["c154"],
       [ev("MOVE", force="pz14", to="pz14_3", front=("p3a", "p3b"), pace="CHARGE", start=0, end=0.6), ev("MOVE", force="s_tr", to="s_tr_1", front=("t1a", "t1b"), pace="WITHDRAW", start=0.2, end=0.8),
        ev("NOTE", at="bank_tractor", text="The Volga, 07:00", start=0.6), ev("HOLD", force="s_no")],
       caveat="Ziemke and Bauer. Where the defenders of the works went is drawn: Soviet troops were later dug in along the bank as far north as the brickworks."),
  shot("By dark the Tractor Factory and the brickworks were German, and the line stood three hundred yards from Chuikov's command post in the cliff above the Volga. Sixth Army would remember it as \"the one really complete success in the battle for the northern part of Stalingrad.\"",
       ["c205", "rp_cp", "rp_success", "c307"],
       [ev("MOVE", force="pz14", to="pz14_4w", front=("p4a", "p4b"), start=0, end=0.6), ev("MOVE", force="d305", to="d305_3", start=0, end=0.6), ev("MOVE", force="xiv", to="xiv_1", start=0, end=0.6),
        ev("NOTE", at="tractor", text="Taken, 15 October"), ev("NOTE", at="cp", text="Chuikov, 300 yards off", start=0.6), ev("HOLD", force="s_tr")],
       caveat="The Army High Command's report for the 15th; the three hundred yards and Sixth Army's later verdict are Ziemke and Bauer's. Schmidt said on 3 November that the attack had succeeded because the army then had infantry to mop up behind the engineers and the panzer grenadiers.",
       advice=("OPS", "ops_attack", "Engineers take the lead, levelling whole blocks with explosives; panzer grenadiers keep up the momentum; the infantry mops up behind them.", "BORNE_OUT")),
  shot("Across the river the 138th Rifle Division had been ordered over. Its first crossing failed that day: German fire lay on every landing stage.",
       ["c232", "c234"],
       [ev("ENTER", force="s138", to="s138_e"), ev("ENTER", force="ferry", to="ferry_mid", frm="ferry_e", start=0, end=0.5),
        ev("FIRE", force="pz14", at="ferry_w", weapon="ARTILLERY", start=0.2, end=0.9), ev("FIRE", force="li", at="ferry_mid", weapon="ARTILLERY", start=0.3, end=0.9),
        ev("MOVE", force="ferry", to="ferry_e", pace="WITHDRAW", start=0.6, end=1)],
       caveat="Lyudnikov's memoir and Samsonov's history. Which German guns fired on the crossings is not recorded; the landing stages are drawn approximately.",
       frame=("cam_all", 9)),
 ]},
 {"title": "The crossing", "when": "Night of 15 to 16 October 1942", "light": "NIGHT", "frame": {"center": at("cam_b"), "spanKm": 7}, "shots": [
  shot("That night a regiment of the division got across, and went straight into the fight north of the Barrikady.",
       ["c234"],
       [ev("MOVE", force="ferry", to="ferry_w", start=0, end=0.6), ev("MOVE", force="s138", to="s138_1", via=["ferry_w"], start=0, end=1), ev("HOLD", force="s_ba"),
        ev("NOTE", at="s138_1", text="138th Rifle Division, first regiment", start=0.7)],
       caveat="Samsonov and Chuikov both give the night of 15 to 16 October."),
 ]},
 {"title": "The gun factory", "when": "16 to 21 October 1942", "light": "DAY", "frame": {"center": at("cam_b"), "spanKm": 5}, "shots": [
  shot("On the sixteenth the two divisions turned south. They had half the gun factory by 12:00, and the rest of it next day.",
       ["c124"],
       [ev("MOVE", force="ferry", to="ferry_e", start=0, end=0.3), ev("MOVE", force="pz14", to="pz14_5", front=("p5a", "p5b"), start=0, end=0.35), ev("MOVE", force="d305", to="d305_4", start=0, end=0.35),
        ev("CLASH", forces=["pz14", "d305", "s_ba"], start=0.35, end=0.75), ev("LOSS", force="s_ba", severity="HEAVY", start=0.4, end=0.75),
        ev("MOVE", force="s_ba", to="s_ba_1", front=("b1a", "b1b"), pace="WITHDRAW", start=0.75, end=1), ev("MOVE", force="s138", to="lyud", pace="WITHDRAW", start=0.75, end=1),
        ev("MOVE", force="pz14", to="pz14_6", front=("p6a", "p6b"), start=0.75, end=1), ev("MOVE", force="d305", to="d305_5", start=0.75, end=1),
        ev("NOTE", at="barrikady", text="Taken, 17 October", start=0.8)],
       caveat="Ziemke and Bauer. Pockets of Soviet troops were still holding out in the factory's shops on the 21st."),
  shot("But fresh Soviet battalions kept appearing, and the massed guns across the river fired into the city. Since the thirteenth of September the army had lost 343 officers and nearly thirteen thousand men.",
       ["c077", "c131", "c157"],
       [ev("FIRE", force="sguns", target="pz14", weapon="ARTILLERY"), ev("LOSS", force="pz14", severity="LIGHT"), ev("LOSS", force="d305", severity="LIGHT"), ev("HOLD", force="s138")],
       caveat="The figures given to Hitler's adjutant on 17 October: killed, wounded and missing.",
       frame=("cam_all", 11),
       tally=[("Sixth Army's losses, 13 September to 17 October", "343 officers, nearly 13,000 men", "FRIENDLY")]),
  shot("Then the rain came. By midday on the eighteenth the approaches to the Don bridges, over which every supply had to come, were passable only with difficulty. The attack waited.",
       ["c101", "c161"],
       [ev("HOLD", force="pz14"), ev("HOLD", force="d305"), ev("HOLD", force="s_ro"), ev("NOTE", at="barrikady", text="Rain and snow, 18 to 20 October")],
       caveat="Ziemke and Bauer, quoting Sixth Army. The supplies were hampered, not stopped; the corps moved again on the 23rd.",
       advice=("INTEL", "intel_means", "a spell of rain, though it might not touch the city fighting much, could paralyse the army's supplies", "BORNE_OUT")),
 ]},
 {"title": "Red October", "when": "23 October to 1 November 1942", "light": "DAY", "frame": {"center": at("cam_ro"), "spanKm": 5}, "shots": [
  shot("On the twenty-third the Seventy-Ninth Division led the corps into the Red October works. By afternoon it had half the works and most of the bread bakery, and at nightfall a spearhead on the Volga.",
       ["c161"],
       [ev("ENTER", force="d79", to="d79_1", frm="d79_e", start=0, end=0.4), ev("CLASH", forces=["d79", "s_ro"], start=0.4, end=0.8), ev("MOVE", force="d79", to="d79_2", start=0.6, end=1), ev("MOVE", force="s_ro", to="s_ro_1", front=("r1a", "r1b"), pace="WITHDRAW", start=0.6, end=1),
        ev("NOTE", at="redoct", text="23 October", start=0.4)],
       caveat="Ziemke and Bauer. The bread bakery stood between the Red October and Barrikady works."),
  shot("Then the momentum went. For a week the corps fought by day for single workshops and one furnace, and by night tried to stop the boats that brought Chuikov fresh men.",
       ["rp_oct24"],
       [ev("CLASH", forces=["d79", "s_ro"], start=0, end=0.6), ev("MOVE", force="ferry", to="ferry_ro", start=0.3, end=0.9), ev("FIRE", force="li", target="ferry", weapon="ARTILLERY", start=0.5, end=1),
        ev("NOTE", at="redoct", text="Shops 1, 5 and 10, and a furnace")],
       caveat="Ziemke and Bauer, from Sixth Army's records."),
  shot("In the north the panzer corps took most of Spartakovka, and no more.",
       ["rp_oct24", "c127"],
       [ev("MOVE", force="xiv", to="xiv_2", start=0, end=0.5), ev("CLASH", forces=["xiv", "s_no"], start=0.5, end=1), ev("NOTE", at="spart_st", text="24 October")],
       caveat="Ziemke and Bauer say the western two-thirds; the Army High Command's daily report calls the part taken the eastern part. Parts of Rynok and Spartakovka were still Soviet at the end of the month.",
       frame=("spart_st", 6)),
  shot("By the first of November the Seventy-Ninth was too weak for larger tasks. Sixth Army put its decline down to the enemy's massed artillery.",
       ["rp_nov1", "c082"],
       [ev("MOVE", force="ferry", to="ferry_e2", start=0, end=0.4), ev("FIRE", force="sguns", target="d79", weapon="ARTILLERY"), ev("LOSS", force="d79", severity="HEAVY")],
       caveat="The conference of 1 November and Sixth Army's own words, in Ziemke and Bauer."),
  shot("The Sixty-second Army still held two bridgeheads half a mile deep, and its replacements kept coming across the river.",
       ["c127", "c167"],
       [ev("HOLD", force="s_ro"), ev("HOLD", force="s_no"), ev("HOLD", force="s_ba"), ev("MOVE", force="ferry", to="ferry_ro"),
        ev("NOTE", at="s_no_0", text="Bridgehead"), ev("NOTE", at="lazur", text="Bridgehead")],
       caveat="Ziemke and Bauer: one round parts of Rynok and Spartakovka, the other round the chemical plant, reaching into Red October and up the bank to the brickworks.",
       frame=("cam_all", 12),
       advice=("INTEL", "intel_means", "without reinforcements we will not take Stalingrad soon", "BORNE_OUT")),
 ]},
 {"title": "The last round", "when": "11 to 19 November 1942", "light": "DAY", "frame": {"center": at("lyud"), "spanKm": 3}, "shots": [
  shot("Five pioneer battalions came in from the divisions on the Don. On the eleventh of November, four hours before daylight and in freezing weather, Seydlitz struck east of the gun factory.",
       ["c135", "rp_nov11"],
       [ev("MOVE", force="ferry", to="ferry_e", start=0, end=0.3), ev("ENTER", force="pio", to="pio_1", frm="pio_e", pace="CHARGE"), ev("HOLD", force="s138"), ev("HOLD", force="s_ba")],
       caveat="Ziemke and Bauer. The blow fell in the dark; the scene is drawn by day for the rest of the day's fighting."),
  shot("By nightfall one spearhead stood on the cliff above the river and another on the shore. Lyudnikov's division was cut off in a pocket seven hundred metres wide and four hundred deep.",
       ["rp_nov11", "c242"],
       [ev("MOVE", force="pio", to="pio_2", pace="CHARGE", start=0, end=0.5), ev("CLASH", forces=["pio", "s138"], start=0.4, end=1), ev("LOSS", force="pio", severity="LIGHT"),
        ev("NOTE", at="lyud", text="138th Rifle Division, cut off", start=0.5)],
       caveat="Sixth Army reported only a partial success against a numerically strong enemy who defended himself bitterly. The size of the pocket is Samsonov's.",
       tally=[("Lyudnikov's pocket", "about 700 m by 400 m", "ENEMY")]),
  shot("Ice packed along the bank, seventy-five yards out from the shore. The Sixty-second Army counter-attacked along its whole line and was beaten off; the Germans narrowed the pocket and did not end it.",
       ["rp_ice", "rp_nov17", "c242"],
       [ev("CLASH", forces=["pio", "s138"], start=0, end=0.6), ev("HOLD", force="s138"), ev("HOLD", force="ferry"), ev("NOTE", at="bank_barr", text="Drift ice")],
       caveat="Ziemke and Bauer for the 13th to the 18th of November; the Army High Command's report adds some 200 metres gained on the bank east of the gun factory on the 18th."),
  shot("On the nineteenth of November 3,500 Soviet guns and mortars opened on the Romanian Third Army on the Don. At 22:00 the army group ordered every attack in Stalingrad halted, and the panzer divisions out of the city.",
       ["c144", "c182"],
       [ev("NOTE", at="serafimovich", text="19 November: 3,500 guns and mortars"), ev("LEAVE", force="pz14", to="kalach", start=0.4, end=1), ev("HOLD", force="s_ro"), ev("HOLD", force="s138")],
       caveat="Ziemke and Bauer. Three panzer divisions and an infantry division were ordered out; the 14th Panzer Division stands here for them. What followed is another briefing's story.",
       frame=("cam_don", 170),
       advice=("INTEL", "intel_means", "There are no reserves behind the front", "UNHEEDED"),
       tally=[("Soviet guns and mortars, 19 November", "3,500", "ENEMY")]),
 ]},
]

replay = {
 "title": "The factories on the Volga",
 "otherwise": {"text": "History records a different order. On the thirteenth of October 1942 Paulus decided to attack the next day with the two divisions that had arrived, without waiting for the Seventy-Ninth Division or the ammunition trains. Hitler had named the total occupation of Stalingrad the army group's most important mission, and delay had its danger too, for a spell of rain could paralyse the army's supplies.",
               "claims": ["c073", "c304", "c001", "c305"]},
 "forces": forces,
 "ground": ground,
 "scenes": scenes,
 "result": {"text": "The Tractor Factory, the gun factory and half of Red October were taken, but the 62nd Army still held the Volga bank when the Soviet counter-offensive opened on 19 November 1942 and the assault was called off.",
            "claims": ["c205", "c124", "c161", "c127", "c242", "c144", "c182"]},
}
json.dump({"briefingId": "stalingrad_city_1942__german", "places": P, "replay": replay}, open(os.path.join(HERE, "replay.json"), "w"), indent=1, ensure_ascii=False)
n = sum(len(s["shots"]) for s in scenes); w = sum(len(x["text"].split()) for s in scenes for x in s["shots"])
print(n, "shots,", w, "words")
