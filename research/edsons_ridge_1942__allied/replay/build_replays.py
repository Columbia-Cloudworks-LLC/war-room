"""build_replays.py: writes research/edsons_ridge_1942__allied/replay.json and
research/edsons_ridge_1942__japanese/replay.json (run from the repo root, python3 -I).

One choreography, two tellings. Places on the ridge are laid out from the Marine histories'
maps (claim rp_map) by pixel: Map 9 of Zimmerman / Map 20 of Hough on the base of Hough's Map 19,
whose bar gives 0.308 px to the yard; the knoll lettered Hill 2 is put on the gazetteer's point
for the ridge memorial (claim rp_hill). Claim ids below are the Allied dossier's; for the Japanese
file each is translated to that dossier's claim of the same text ("J:" marks a Japanese-only id).
Edit this file, not the two replay.json; then `npm run stage -- <briefingId>` for each.
"""
import json, math

H2 = (272, 300); LAT0, LON0 = -9.4468, 160.0475; M_PX = 0.9144 / 0.308
def px(x, y): return (round(LAT0 - (y - H2[1]) * M_PX / 110574, 5), round(LON0 + (x - H2[0]) * M_PX / 109800, 5))

MAP = "laid out from the maps 'Edson's Ridge, First Phase' and 'Final Phase' (claim rp_map) round the gazetteer's point for the ridge memorial; a reconstruction"
PLACES = {}
def place(key, pt, label, frm=MAP, geo=False):
    lat, lon = pt if geo else px(*pt)
    PLACES[key] = {"lat": lat, "lon": lon, "label": label, "from": frm}
    return "@" + key

place("h123", H2, "Hill 123", "gazetteer.md: Edson's Ridge (OSM node 7140535880, the ridge memorial), which Pacific Wrecks puts on Hill 123 (claim rp_hill)")
place("h80", (372, 440), "Hill 80")
place("cam_ridge", (245, 400), "Edson's Ridge", "for the camera only")
place("cam_knoll", (268, 318), "Hill 123", "for the camera only")
place("cam_rear", (250, 60), "North of the ridge", "for the camera only")
# the line at dusk, 13 September
place("a_pos", (80, 447), "Able Company"); place("a_1", (28, 478), "Able Company"); place("a_2", (130, 417), "Able Company")
place("b_pos", (215, 366), "Baker Company"); place("b_1", (162, 387), "Baker Company"); place("b_2", (268, 346), "Baker Company")
place("p_pos", (345, 300), "Parachute companies"); place("p_1", (300, 330), "Parachute companies"); place("p_2", (390, 272), "Parachute companies")
place("c_pos", (232, 292), "Charlie Company")
place("left_open", (418, 246), "Open left flank")
# about 250 yards south: the line of the night before (claim c053 gives only the distance)
OLD = "about 250 yards south of the dusk line (claim c053 gives the distance only)"
place("b_old", (235, 441), "Line of 12 to 13 September", OLD); place("b_old1", (182, 462), "Line of 12 to 13 September", OLD); place("b_old2", (288, 421), "Line of 12 to 13 September", OLD)
place("p_old", (365, 375), "Line of 12 to 13 September", OLD); place("p_old1", (320, 405), "Line of 12 to 13 September", OLD); place("p_old2", (410, 347), "Line of 12 to 13 September", OLD)
# Baker refused, and the last line round the knoll
place("b_ref", (222, 348), "Baker Company"); place("b_ref1", (186, 318), "Baker Company"); place("b_ref2", (268, 350), "Baker Company")
place("platoon", (196, 318), "Baker's right platoon")
place("c_fin", (226, 318), "Charlie Company"); place("c_fin1", (199, 300), "Charlie Company"); place("c_fin2", (260, 333), "Charlie Company")
place("b_fin", (284, 329), "Baker Company"); place("b_fin1", (264, 335), "Baker Company"); place("b_fin2", (306, 321), "Baker Company")
place("a_fin", (201, 281), "Able Company"); place("a_fin1", (200, 263), "Able Company"); place("a_fin2", (200, 297), "Able Company")
place("p_back", (300, 266), "Parachute companies"); place("p_bk1", (288, 282), "Parachute companies"); place("p_bk2", (312, 252), "Parachute companies")
place("r_fin", (338, 291), "Reserve battalion"); place("r_fin1", (328, 316), "Reserve battalion"); place("r_fin2", (345, 268), "Reserve battalion")
place("fin_w", (198, 264), "Final line"); place("fin_sw", (200, 302), "Final line"); place("fin_s", (232, 327), "Final line"); place("fin_s2", (266, 337), "Final line"); place("fin_se", (306, 322), "Final line"); place("fin_e", (324, 300), "Final line")
# the attackers
JUNGLE = "the jungle south of the ridge, off the maps' lower edge: the direction only (claims rp_flare, rp_map)"
place("south", (290, 640), "Jungle south of the ridge", JUNGLE); place("south_w", (130, 620), "Jungle south of the ridge", JUNGLE); place("south_e", (480, 400), "Jungle east of the ridge", JUNGLE)
place("form_m", (290, 560), "Jungle south of the ridge", JUNGLE); place("form_w", (150, 545), "Jungle south of the ridge", JUNGLE)
place("km_1", (228, 398), "Main attack"); place("km_1a", (184, 415), "Main attack"); place("km_1b", (276, 380), "Main attack")
place("km_2", (230, 380), "Main attack"); place("km_3", (276, 362), "Main attack"); place("km_3a", (240, 372), "Main attack"); place("km_3b", (312, 352), "Main attack")
place("km_4", (280, 346), "Main attack")
place("kw_gap0", (152, 445), "Gap between Able and Baker"); place("kw_gap", (148, 396), "Gap between Able and Baker"); place("kw_2", (166, 338), "Western column")
place("kw_3", (172, 312), "Western column"); place("kw_3a", (168, 290), "Western column"); place("kw_3b", (180, 336), "Western column")
place("ke_1", (388, 314), "Eastern attack"); place("ke_1a", (362, 338), "Eastern attack"); place("ke_1b", (412, 292), "Eastern attack")
place("ke_2", (352, 322), "Eastern attack")
place("south_ground", (300, 520), "Ground south of the ridge", "claim c057: 'registered on areas in the south'; the direction only")
# behind the ridge
CP = "claim c051: 'at the edge of the jungle at the north end of the ridge'; put at the north end of the high ground on the maps (place approximate)"
place("div_cp", (95, 100), "Division command post (place approximate)", CP)
place("engineers", (215, 82), "Engineers (place approximate)", "claim rp_patrol: 'east of the division CP'; put east of the command post's approximate place")
place("eng_1", (200, 100), "Engineers (place approximate)", "as engineers"); place("eng_2", (232, 66), "Engineers (place approximate)", "as engineers")
place("patrol_to", (220, 104), "Engineers (place approximate)", "as engineers")
place("aoba_v1", (140, 430), "West of the ridge", "the track is not sourced: claim rp_nids gives only 'past Bloody Ridge'")
place("aoba_v2", (150, 250), "West of the ridge", "as above")
place("aoba_to", (118, 150), "Short of the division command post (place approximate)", "claim rp_nids: 'a point just short of the Marine divisional headquarters'")
place("field", (-9.4281, 160.0547), "Henderson Field", "gazetteer.md (GeoNames 6295679)", geo=True)
place("guns", (-9.4340, 160.0490), "Howitzers (place approximate)", "claims c127 and rp_patrol: ranges of 1,600 to 2,000 yards, 'south of the airfield'; put about 1,700 yards north of the dusk line", geo=True)
place("assembly", (-9.4375, 160.0510), "Reserve assembly area", "the briefing's plot unit_reserve (claim c055)", geo=True)
place("cam_back", (-9.4405, 160.0490), "Between the ridge and the airfield", "for the camera only", geo=True)
place("strafe", (335, 470), "South end of the ridge")
# the Ilu line
ILU = "the briefing's plot front_east (claim c058): the inland end of the First Marines' line"
place("m31", (-9.4495, 160.0662), "Third Battalion, First Marines", ILU, geo=True); place("m31_a", (-9.4533, 160.0660), "Third Battalion, First Marines", ILU, geo=True); place("m31_b", (-9.4457, 160.0663), "Third Battalion, First Marines", ILU, geo=True)
PLAIN = "claim rp_flanks: across the grassy plain east of the line; the direction only"
place("kuma_from", (-9.4520, 160.0770), "Plain east of the Ilu line", PLAIN, geo=True); place("kuma_to", (-9.4508, 160.0680), "Plain east of the Ilu line", PLAIN, geo=True)
place("kuma_a", (-9.4530, 160.0679), "Plain east of the Ilu line", PLAIN, geo=True); place("kuma_b", (-9.4486, 160.0681), "Plain east of the Ilu line", PLAIN, geo=True)
place("cam_ilu", (-9.4500, 160.0690), "Ilu plain", "for the camera only", geo=True)
WEST = "claims c058 and rp_flanks: a ridge commanding the coastal road in the west sector; put inland of the gazetteer's Kukum (place approximate)"
place("m35", (-9.4390, 159.9840), "West sector (place approximate)", WEST, geo=True); place("m35_a", (-9.4366, 159.9838), "West sector (place approximate)", WEST, geo=True); place("m35_b", (-9.4414, 159.9843), "West sector (place approximate)", WEST, geo=True)
place("oka_from", (-9.4425, 159.9730), "Jungle west of the perimeter", "claim rp_flanks: 'debouching from the jungles'; the direction only", geo=True)
place("oka_to", (-9.4392, 159.9829), "West sector (place approximate)", WEST, geo=True)
place("austen_s", (-9.4930, 159.9842), "Southern slopes of Mount Austen", "gazetteer.md: Mount Austen (GeoNames 2109687), a little south of the summit (claim c093)", geo=True)
place("cam_west", (-9.4600, 160.0100), "Between the ridge and Mount Austen", "for the camera only", geo=True)

def F(a, b): return [a, b]
ALLIED = "edsons_ridge_1942__allied"; JAPAN = "edsons_ridge_1942__japanese"

def forces(us, them, jp):
    L = (lambda a, j: j if jp else a)
    return [
        {"forceId": "b_co", "label": L("Baker Company, raiders", "Raiders: centre company"), "allegiance": us, "kind": "INFANTRY", "position": "@b_old", "front": F("@b_old1", "@b_old2"), "claims": ["c054", "c053"], **({} if jp else {"featureId": "zone_ridge"})},
        {"forceId": "paras", "label": L("Parachute companies", "Parachutists"), "allegiance": us, "kind": "INFANTRY", "position": "@p_old", "front": F("@p_old1", "@p_old2"), "claims": ["c054", "c053"]},
        {"forceId": "a_co", "label": L("Able Company, raiders", "Raiders: company by the Lunga"), "allegiance": us, "kind": "INFANTRY", "position": "@a_pos", "front": F("@a_1", "@a_2"), "claims": ["c054"]},
        {"forceId": "c_co", "label": L("Charlie Company, reserve", "Raiders: reserve company"), "allegiance": us, "kind": "INFANTRY", "position": "@c_pos", "claims": ["c054"]},
        {"forceId": "guns", "label": L("105 mm howitzers", "American howitzers"), "allegiance": us, "kind": "ARTILLERY", "position": "@guns", "claims": ["c057", "c127"]},
        {"forceId": "reserve", "label": L("Reserve: Second Battalion, Fifth Marines", "American reserve battalion"), "allegiance": us, "kind": "INFANTRY", "position": "@assembly", "claims": ["c055"], **({} if jp else {"featureId": "unit_reserve"})},
        {"forceId": "engineers", "label": L("Engineers", "American engineers"), "allegiance": us, "kind": "INFANTRY", "position": "@engineers", "front": F("@eng_1", "@eng_2"), "claims": ["rp_patrol"]},
        {"forceId": "m31", "label": L("Third Battalion, First Marines", "Marines on the Ilu"), "allegiance": us, "kind": "INFANTRY", "position": "@m31", "front": F("@m31_a", "@m31_b"), "claims": ["c066", "rp_flanks"], **({} if jp else {"featureId": "front_east"})},
        {"forceId": "m35", "label": L("Third Battalion, Fifth Marines", "Marines in the west"), "allegiance": us, "kind": "INFANTRY", "position": "@m35", "front": F("@m35_a", "@m35_b"), "claims": ["c066", "rp_flanks"]},
        {"forceId": "p400", "label": L("P-400s", "American P-400s"), "allegiance": us, "kind": "AIRCRAFT", "strength": 3, "counted": "aircraft", "claims": ["rp_p400"]},
        {"forceId": "k_main", "label": L("Kawaguchi: main attack", "Main attack"), "allegiance": them, "kind": "INFANTRY", "claims": ["rp_flare", "c075"], "featureId": "zone_main" if jp else "zone_enemy_south"},
        {"forceId": "k_west", "label": L("Kawaguchi: western column", "Western column"), "allegiance": them, "kind": "INFANTRY", "claims": ["rp_gap"]},
        {"forceId": "k_east", "label": L("Kawaguchi: eastern attack", "Eastern attack"), "allegiance": them, "kind": "INFANTRY", "claims": ["rp_east"]},
        {"forceId": "aoba", "label": "Aoba Battalion", "allegiance": them, "kind": "INFANTRY", "claims": ["rp_nids"]},
        {"forceId": "patrol", "label": L("Japanese patrol", "Patrol"), "allegiance": them, "kind": "INFANTRY", "strength": 30, "claims": ["rp_patrol"]},
        {"forceId": "kuma", "label": L("Japanese on the Ilu plain", "Attack on the Ilu"), "allegiance": them, "kind": "INFANTRY", "claims": ["c066", "rp_flanks"]},
        {"forceId": "oka", "label": L("Third force, probably Oka's", "Third force, probably Oka's"), "allegiance": them, "kind": "INFANTRY", "claims": ["c066"], **({"featureId": "site_oka"} if jp else {})},
    ]

# ---- the choreography, shot by shot (shared) ----
EV = {
 "gather": [
    {"kind": "ENTER", "force": "k_main", "from": "@south", "to": "@form_m"},
    {"kind": "ENTER", "force": "k_west", "from": "@south_w", "to": "@form_w"},
    {"kind": "HOLD", "force": "a_co"}],
 "withdraw": [
    {"kind": "MOVE", "force": "b_co", "to": "@b_pos", "front": F("@b_1", "@b_2"), "pace": "WITHDRAW"},
    {"kind": "MOVE", "force": "paras", "to": "@p_pos", "front": F("@p_1", "@p_2"), "pace": "WITHDRAW"},
    {"kind": "HOLD", "force": "a_co"}, {"kind": "HOLD", "force": "c_co"}],
 "register": [
    {"kind": "FIRE", "force": "guns", "at": "@south_ground", "weapon": "ARTILLERY"},
    {"kind": "HOLD", "force": "reserve"}],
 "sunset": [
    {"kind": "HOLD", "force": "b_co"}, {"kind": "HOLD", "force": "paras"}, {"kind": "HOLD", "force": "a_co"},
    {"kind": "NOTE", "at": "@left_open", "text": "Left flank open"}],
 "flare": [
    {"kind": "ENTER", "force": "k_main", "from": "@south", "to": "@form_m", "start": 0, "end": 0.25},
    {"kind": "ENTER", "force": "k_west", "from": "@south_w", "to": "@form_w", "start": 0, "end": 0.25},
    {"kind": "ILLUMINATE", "force": "k_main", "at": "@b_pos", "start": 0.25, "end": 0.7},
    {"kind": "MOVE", "force": "k_main", "to": "@km_1", "front": F("@km_1a", "@km_1b"), "pace": "CHARGE", "start": 0.4, "end": 1},
    {"kind": "MOVE", "force": "k_west", "to": "@kw_gap0", "pace": "CHARGE", "start": 0.4, "end": 1}],
 "flare_jp": [
    {"kind": "ILLUMINATE", "force": "k_main", "at": "@b_pos", "start": 0, "end": 0.6},
    {"kind": "MOVE", "force": "k_main", "to": "@km_1", "front": F("@km_1a", "@km_1b"), "pace": "CHARGE", "start": 0.3, "end": 1},
    {"kind": "MOVE", "force": "k_west", "to": "@kw_gap0", "pace": "CHARGE", "start": 0.3, "end": 1}],
 "gap": [
    {"kind": "MOVE", "force": "k_main", "to": "@km_2", "pace": "CHARGE", "start": 0, "end": 0.3},
    {"kind": "CLASH", "forces": ["k_main", "b_co"], "start": 0.3, "end": 0.6},
    {"kind": "MOVE", "force": "k_main", "to": "@km_1", "pace": "WITHDRAW", "start": 0.6, "end": 0.9},
    {"kind": "MOVE", "force": "k_west", "to": "@kw_gap", "pace": "CHARGE", "start": 0.4, "end": 1},
    {"kind": "NOTE", "at": "@kw_gap", "text": "Gap between the companies"}],
 "refuse": [
    {"kind": "MOVE", "force": "k_west", "to": "@kw_2", "pace": "CHARGE", "start": 0, "end": 0.6},
    {"kind": "MOVE", "force": "b_co", "to": "@b_ref", "front": F("@b_ref1", "@b_ref2"), "start": 0.2, "end": 0.9},
    {"kind": "NOTE", "at": "@platoon", "text": "Right platoon falls back 250 yards"},
    {"kind": "FIRE", "force": "k_main", "target": "b_co", "weapon": "RIFLES"}],
 "guns": [
    {"kind": "FIRE", "force": "guns", "target": "k_main", "weapon": "ARTILLERY"},
    {"kind": "LOSS", "force": "k_main", "severity": "HEAVY"},
    {"kind": "HOLD", "force": "b_co"}],
 "refuse_guns": [
    {"kind": "MOVE", "force": "k_west", "to": "@kw_2", "pace": "CHARGE", "start": 0, "end": 0.5},
    {"kind": "MOVE", "force": "b_co", "to": "@b_ref", "front": F("@b_ref1", "@b_ref2"), "start": 0.1, "end": 0.6},
    {"kind": "FIRE", "force": "guns", "target": "k_main", "weapon": "ARTILLERY", "start": 0.5, "end": 1}],
 "infiltrate": [
    {"kind": "MOVE", "force": "k_main", "to": "@km_2", "pace": "CHARGE", "start": 0, "end": 0.4},
    {"kind": "CLASH", "forces": ["k_main", "b_co"], "start": 0.4, "end": 1},
    {"kind": "FIRE", "force": "k_west", "target": "b_co", "weapon": "MACHINE_GUNS"},
    {"kind": "LOSS", "force": "b_co", "severity": "HEAVY"}],
 "east": [
    {"kind": "ENTER", "force": "k_east", "from": "@south_e", "to": "@ke_1", "front": F("@ke_1a", "@ke_1b"), "start": 0, "end": 0.5},
    {"kind": "FIRE", "force": "k_east", "target": "paras", "weapon": "ARTILLERY", "start": 0, "end": 0.4},
    {"kind": "CLASH", "forces": ["k_east", "paras"], "start": 0.5, "end": 0.7},
    {"kind": "MOVE", "force": "paras", "to": "@p_back", "front": F("@p_bk1", "@p_bk2"), "pace": "WITHDRAW", "start": 0.7, "end": 1},
    {"kind": "MOVE", "force": "k_east", "to": "@ke_2", "pace": "CHARGE", "start": 0.75, "end": 1}],
 "sixty": [
    {"kind": "FIRE", "force": "guns", "target": "k_main", "weapon": "ARTILLERY"},
    {"kind": "MOVE", "force": "c_co", "to": "@c_fin", "front": F("@c_fin1", "@c_fin2"), "start": 0, "end": 0.4},
    {"kind": "MOVE", "force": "b_co", "to": "@b_fin", "front": F("@b_fin1", "@b_fin2"), "pace": "WITHDRAW", "start": 0.1, "end": 0.8},
    {"kind": "MOVE", "force": "a_co", "to": "@a_fin", "front": F("@a_fin1", "@a_fin2"), "pace": "WITHDRAW", "start": 0.1, "end": 0.9}],
 "hold": [
    {"kind": "HOLD", "force": "c_co"}, {"kind": "HOLD", "force": "b_co"}, {"kind": "HOLD", "force": "a_co"},
    {"kind": "NOTE", "at": "@h123", "text": "Hill 123: the last knoll"},
    {"kind": "MOVE", "force": "k_main", "to": "@km_3", "front": F("@km_3a", "@km_3b")},
    {"kind": "MOVE", "force": "k_west", "to": "@kw_3", "front": F("@kw_3a", "@kw_3b")}],
 "dozen": [
    {"kind": "NOTE", "at": "@h123", "text": "Hill 123: the last knoll"},
    {"kind": "ILLUMINATE", "force": "k_main", "at": "@b_fin", "start": 0, "end": 0.4},
    {"kind": "FIRE", "force": "guns", "target": "k_main", "weapon": "ARTILLERY", "start": 0.15, "end": 1},
    {"kind": "MOVE", "force": "k_main", "to": "@km_4", "pace": "CHARGE", "start": 0.2, "end": 0.5},
    {"kind": "CLASH", "forces": ["k_main", "b_co"], "start": 0.5, "end": 0.75},
    {"kind": "MOVE", "force": "k_main", "to": "@km_3", "pace": "WITHDRAW", "start": 0.75, "end": 1},
    {"kind": "FIRE", "force": "c_co", "target": "k_west", "weapon": "MACHINE_GUNS"}],
 "wall": [
    {"kind": "NOTE", "at": "@h123", "text": "Hill 123: the last knoll"},
    {"kind": "FIRE", "force": "guns", "target": "k_main", "weapon": "ARTILLERY"},
    {"kind": "FIRE", "force": "b_co", "target": "k_main", "weapon": "MACHINE_GUNS"},
    {"kind": "MOVE", "force": "k_east", "to": "@fin_e", "pace": "CHARGE", "start": 0, "end": 0.4},
    {"kind": "CLASH", "forces": ["k_east", "b_co"], "start": 0.4, "end": 0.8},
    {"kind": "MOVE", "force": "k_east", "to": "@ke_2", "pace": "WITHDRAW", "start": 0.8, "end": 1},
    {"kind": "LOSS", "force": "k_main", "severity": "HEAVY"}, {"kind": "LOSS", "force": "k_east", "severity": "HEAVY"}],
 "reserve": [
    {"kind": "NOTE", "at": "@h123", "text": "Hill 123: the last knoll"},
    {"kind": "MOVE", "force": "reserve", "to": "@r_fin", "front": F("@r_fin1", "@r_fin2"), "via": ["@p_back"]},
    {"kind": "FIRE", "force": "guns", "target": "k_main", "weapon": "ARTILLERY", "start": 0.4, "end": 1},
    {"kind": "HOLD", "force": "b_co"}],
 "ilu": [
    {"kind": "ENTER", "force": "kuma", "from": "@kuma_from", "to": "@kuma_to", "front": F("@kuma_a", "@kuma_b"), "start": 0, "end": 0.55},
    {"kind": "FIRE", "force": "m31", "target": "kuma", "weapon": "MACHINE_GUNS", "start": 0.35, "end": 1},
    {"kind": "FIRE", "force": "kuma", "target": "m31", "weapon": "RIFLES", "start": 0.55, "end": 1},
    {"kind": "LOSS", "force": "kuma", "severity": "LIGHT", "start": 0.65, "end": 1},
    {"kind": "NOTE", "at": "@m31_b", "text": "Line wired in"}],
 "aoba": [
    {"kind": "NOTE", "at": "@div_cp", "text": "Division command post"},
    {"kind": "ENTER", "force": "aoba", "from": "@aoba_v1", "to": "@aoba_to", "start": 0, "end": 0.55},
    {"kind": "FIRE", "force": "guns", "target": "aoba", "weapon": "ARTILLERY", "start": 0.45, "end": 0.9},
    {"kind": "LOSS", "force": "aoba", "severity": "HEAVY", "start": 0.6, "end": 0.85},
    {"kind": "LEAVE", "force": "aoba", "to": "@aoba_v2", "start": 0.85, "end": 1}],
 "patrol": [
    {"kind": "NOTE", "at": "@div_cp", "text": "Division command post"},
    {"kind": "ENTER", "force": "patrol", "from": "@aoba_v2", "to": "@patrol_to", "start": 0, "end": 0.4},
    {"kind": "CLASH", "forces": ["patrol", "engineers"], "start": 0.4, "end": 0.75},
    {"kind": "LOSS", "force": "engineers", "severity": "LIGHT", "start": 0.5, "end": 0.75},
    {"kind": "LOSS", "force": "patrol", "severity": "HEAVY", "start": 0.5, "end": 0.75},
    {"kind": "LEAVE", "force": "patrol", "to": "@aoba_v2", "start": 0.8, "end": 1}],
 "p400": [
    {"kind": "ENTER", "force": "p400", "from": "@field", "to": "@strafe", "start": 0, "end": 0.45},
    {"kind": "FIRE", "force": "p400", "target": "k_main", "weapon": "BOMBS", "start": 0.4, "end": 0.75},
    {"kind": "ROUT", "force": "k_main", "to": "@south", "start": 0.6, "end": 1},
    {"kind": "ROUT", "force": "k_west", "to": "@south_w", "start": 0.6, "end": 1},
    {"kind": "ROUT", "force": "k_east", "to": "@south", "start": 0.6, "end": 1},
    {"kind": "LEAVE", "force": "p400", "to": "@field", "start": 0.8, "end": 1}],
 "oka": [
    {"kind": "ENTER", "force": "oka", "from": "@oka_from", "to": "@oka_to", "start": 0, "end": 0.45},
    {"kind": "CLASH", "forces": ["oka", "m35"], "start": 0.45, "end": 0.7},
    {"kind": "FIRE", "force": "m35", "target": "oka", "weapon": "RIFLES", "start": 0.3, "end": 0.7},
    {"kind": "ROUT", "force": "oka", "to": "@oka_from", "start": 0.7, "end": 1}],
 "retreat_a": [
    {"kind": "LEAVE", "force": "k_main", "to": "@austen_s"},
    {"kind": "NOTE", "at": "@austen_s", "text": "Round Mount Austen"}],
 "retreat_b": [
    {"kind": "LEAVE", "force": "k_west", "to": "@austen_s"},
    {"kind": "LEAVE", "force": "k_east", "to": "@austen_s"},
    {"kind": "NOTE", "at": "@austen_s", "text": "Round Mount Austen, over a week"}],
 "retreat": [
    {"kind": "LEAVE", "force": "k_main", "to": "@austen_s"},
    {"kind": "LEAVE", "force": "k_west", "to": "@austen_s"},
    {"kind": "LEAVE", "force": "k_east", "to": "@austen_s"},
    {"kind": "NOTE", "at": "@austen_s", "text": "Round Mount Austen, over a week"}],
 "count": [
    {"kind": "HOLD", "force": "c_co"}, {"kind": "HOLD", "force": "reserve"},
    {"kind": "NOTE", "at": "@h123", "text": "Hill 123"}],
}

def frame(c, span): return {"center": c, "spanKm": span}
RIDGE = frame("@cam_ridge", 1.35); KNOLL = frame("@cam_knoll", 0.75); BACK = frame("@cam_back", 3.4); REAR = frame("@cam_rear", 1.3)
TIMES = "The histories differ on the hour: Hough has the flare about 21:00 and Miller the first shells at 21:00, Zimmerman a first blow at 18:30, Hoffman the assault 'just after darkness fell', and the Japanese defence institute's paper gives 20:00."
LOSSES = "Miller's figures; the Japanese count is their own report as he gives it. Zimmerman counts more than 600 dead found on and beside the ridge; Hoffman counts the raiders' and parachutists' losses differently, at 263 for the two battalions."
AOBA = "The Aoba Battalion's advance is from the Japanese defence institute's paper (Saito, 2013); the American histories speak only of small parties behind the ridge. Its track is not recorded."

def shot(text, claims, ev, **kw):
    s = {"text": text, "claims": claims, "events": [dict(e) for e in EV[ev]]}
    s.update(kw); return s

def allied():
    U, T = "FRIENDLY", "ENEMY"
    scenes = [
     {"title": "The new line", "when": "13 September, afternoon to sunset", "light": "DUSK", "frame": RIDGE, "shots": [
        shot("Edson pulled his men back to higher ground, about 250 yards north. The parachutists took the left, Baker Company the centre, Able Company the slope to the Lunga, and Charlie Company the knoll behind.", ["c053", "c054"], "withdraw"),
        shot("Behind them the howitzers registered on the ground to the south. The reserve battalion waited between the ridge and the airfield.", ["c057", "c055"], "register", frame=BACK),
        shot("At sunset the line was a string of small groups, each about a platoon. It was neither continuous nor complete, and the left flank hung open.", ["rp_sunset", "c123", "c053"], "sunset"),
     ]},
     {"title": "Out of the jungle", "when": "13 September, about 21:00", "light": "NIGHT", "frame": RIDGE, "shots": [
        shot("About 21:00 a flare rose from the jungle to the south. With no guns to prepare the way, two Japanese battalions came at the centre and right of the line.", ["rp_flare", "c075", "c138"], "flare", caveat=TIMES + " The 2,000 is Miller's estimate.", tally=[{"label": "Japanese attacking the ridge", "value": "about 2,000", "allegiance": T}],
             advice={"advisorRole": "INTEL", "nodeId": "intel_edson", "said": "They'll be back.", "verdict": "BORNE_OUT"}),
        shot("Baker Company, on its knoll, took the first rush and threw it back. But a second column found the gap on Baker's right and cut off its end platoon.", ["rp_gap"], "gap"),
        shot("The platoon fought its way back 250 yards along the ridge to Charlie Company. Baker bent its right flank back along the western slope.", ["rp_gap"], "refuse"),
     ]},
     {"title": "The guns", "when": "13 September, 21:00 to 22:30", "light": "NIGHT", "frame": RIDGE, "shots": [
        shot("The battery that had registered opened at 21:00, and two more joined it. Edson called the shells closer and closer, until they fell within 200 yards of Baker Company.", ["rp_guns", "c127"], "guns", frame=BACK,
             advice={"advisorRole": "LOGISTICS", "nodeId": "log_guns", "said": "We are registering this afternoon on the ground to the south.", "verdict": "BORNE_OUT"}),
        shot("Still they came on. Infiltrators took some of Baker's foxholes, the telephone lines were cut, and mortar shells drummed the ridge.", ["rp_infiltrate", "c076"], "infiltrate"),
        shot("At 22:30, after a violent barrage, the attack shifted east. Shouting \"Gas attack!\" in English, the Japanese came out of the jungle through smoke and drove the parachutists back along the ridge.", ["rp_east", "c077"], "east", caveat="Hough and Miller give 22:30; Hoffman has the assault go in at 22:00 across the whole ridge, and the parachutists ordered back by their own executive officer.",
             advice={"advisorRole": "INTEL", "nodeId": "intel_edson", "said": "my left flank is open", "verdict": "BORNE_OUT"}),
     ]},
     {"title": "The last knoll", "when": "13 to 14 September, 22:30 to 04:00", "light": "NIGHT", "frame": KNOLL, "shots": [
        shot("Baker Company was down to about sixty men, open on both flanks and in front. Edson called it back to Charlie Company's knoll, brought Able Company in beside it, and covered the move with shellfire.", ["rp_sixty"], "sixty", frame=RIDGE, tally=[{"label": "Baker Company", "value": "about 60 men", "allegiance": U}]),
        shot("He ordered his men to hold at all costs. It was the last high ground south of the airfield.", ["c143", "c069", "rp_hill"], "hold", caveat="The official histories do not number the knolls. Hill 123 is Pacific Wrecks's name for the northern one; Hoffman writes of Hill 120."),
        shot("More than a dozen times the Japanese came up the slope. A flare went up before each attack, and the gunners took it for their mark. They fired 1,992 rounds that night.", ["c071", "rp_flares_ref", "c073"], "dozen", caveat="Hough says more than a dozen attacks, Miller about twelve.", tally=[{"label": "105 mm rounds fired", "value": "1,992", "allegiance": U}]),
        shot("The barrage stood like a wall before the knoll. Those who came through it met rifles and machine guns at short range, and then the Marines hand to hand.", ["rp_wall", "c126"], "wall"),
        shot("At 04:00, with the attacks still coming, the reserve battalion began to file up through the dark, one company at a time, onto the left of the knoll.", ["rp_reserve"], "reserve", frame=frame("@cam_back", 2.4)),
     ]},
     {"title": "Beside and behind the ridge", "when": "13 to 14 September, midnight to daybreak", "light": "NIGHT", "frame": REAR, "shots": [
        shot("About midnight, two companies struck the right of the First Marines' line on the Ilu plain, east of the ridge. The line was wired in, and it held.", ["c066", "rp_flanks"], "ilu", frame=frame("@cam_ilu", 2.2),
             caveat="Miller's 'about two companies'; Hough says two reinforced companies. Which unit attacked is not settled: Zimmerman names the First Battalion, 124th Infantry, Miller thinks perhaps the Ichiki rear echelon.",
             advice={"advisorRole": "OPS", "nodeId": "ops_reserve", "said": "an attack on the perimeter from the south or the southeast is likely", "verdict": "BORNE_OUT"}),
        shot("Some Japanese got past the ridge. One battalion was stopped by a wall of fire just short of the division command post, and a small band reached the neighbourhood of the airfield.", ["rp_nids", "rp_past", "c051"], "aoba", caveat=AOBA + " The small band is Hoffman's; he says the Marines guarding the airfield dealt with it."),
        shot("At 05:30 a patrol of some thirty took two machine-gun posts from the engineers east of the command post. Gunners came up to hold the line, and at daylight the patrol went back into the jungle.", ["rp_patrol", "c080"], "patrol", caveat="Hough alone tells this. Four engineers were killed and fourteen wounded; ten Japanese were buried there.", tally=[{"label": "Engineers", "value": "4 killed, 14 wounded", "allegiance": U}]),
     ]},
     {"title": "Daylight", "when": "14 September", "light": "DAY", "frame": RIDGE, "shots": [
        shot("By daylight the attacks had dwindled to sniping. Three P-400s took off from Henderson Field and bombed and strafed the Japanese below the ridge into retreat.", ["c082", "rp_p400"], "p400", frame=frame("@cam_back", 3.6)),
        shot("That afternoon a third force, probably Colonel Oka's, came out of the jungle in the west against a ridge held by the Fifth Marines. Counterattacks and shellfire drove it back down the slope.", ["c066", "rp_flanks", "c058"], "oka", frame=frame("@m35", 2.6)),
        shot("Kawaguchi's men went west, cutting a trail round the southern slopes of Mount Austen. It took them over a week, and wounded died along the way.", ["c093", "c094"], "retreat", frame=frame("@cam_west", 12)),
        shot("The Marines on the ridge had lost 31 killed, 103 wounded and nine missing, a fifth of those engaged. Of some 2,000 Japanese who attacked it, about 600 lay dead there.", ["rp_marine_losses", "c138", "c086"], "count", frame=KNOLL, caveat=LOSSES,
             tally=[{"label": "Marines on the ridge", "value": "31 killed, 103 wounded, 9 missing", "allegiance": U}, {"label": "Japanese killed on the ridge", "value": "about 600", "allegiance": T}, {"label": "Japanese, by their own report", "value": "633 killed, 505 wounded", "allegiance": T}]),
     ]},
    ]
    return {
        "title": "The night of 13 September",
        "otherwise": {"text": "That is not the order history records. Vandegrift let Edson fall back to a stronger, higher position, with the howitzers registered to the south and the reserve battalion behind the ridge. Edson's men were exhausted and had failed that morning to throw the enemy back, and the higher ground lay only about 250 yards to the north.", "claims": ["c053", "c009", "c055", "c057"]},
        "forces": forces(U, T, False),
        "ground": ground(U),
        "scenes": scenes,
        "result": {"text": "The ridge was held, and Henderson Field with it; Kawaguchi's force retreated west, by its own report with 633 killed and 505 wounded.", "claims": ["c082", "c086", "c093"]},
    }

def ground(us):
    return {"note": "Laid out from the maps 'Edson's Ridge, First Phase' and 'Final Phase' in the Marine histories (Hough's Maps 19 and 20, Zimmerman's Map 9), by the scale in yards on Map 19, round the charted point of the ridge memorial, which Pacific Wrecks lists at Hill 123. The official histories do not number the knolls. Every line is a reconstruction, the dusk line is drawn whole where the maps show separate groups, and the place of the division command post is approximate.",
            "claims": ["rp_map", "rp_hill", "c051"],
            "marks": [
                {"shape": "POINT", "points": ["@h123"], "label": "Hill 123"},
                {"shape": "POINT", "points": ["@h80"], "label": "Hill 80"},
                {"shape": "LINE", "points": ["@a_1", "@a_2"], "allegiance": us},
                {"shape": "LINE", "points": ["@b_1", "@b_2", "@p_1", "@p_2"], "label": "Line at dusk", "allegiance": us},
                {"shape": "LINE", "points": ["@fin_w", "@fin_sw", "@fin_s", "@fin_s2", "@fin_se", "@fin_e"], "label": "Final line", "allegiance": us},
                {"shape": "POINT", "points": ["@div_cp"], "label": "Division command post (approximate)", "allegiance": us},
            ]}

def japanese():
    U, T = "ENEMY", "FRIENDLY"   # U: the Americans, T: Kawaguchi's men
    scenes = [
     {"title": "The second attempt", "when": "13 September, daylight to dusk", "light": "DUSK", "frame": RIDGE, "shots": [
        shot("Through the daylight Kawaguchi's officers gathered battalions that the first night had scattered over the jungle. This time the attack would go in over the open ground of the ridge.", ["J:c026", "J:c028"], "gather"),
        shot("On the ridge the Americans drew back about 250 yards to higher ground: parachutists on their left, raiders in the centre and down to the Lunga, one company on the knoll behind.", ["c053", "c054"], "withdraw"),
        shot("Behind them, howitzers registered on the ground to the south, and a reserve battalion waited between the ridge and the airfield.", ["c057", "c055"], "register", frame=BACK),
     ]},
     {"title": "Out of the jungle", "when": "13 September, after dark", "light": "NIGHT", "frame": RIDGE, "shots": [
        shot("The attack opened after dark. A flare went up, and with no artillery to prepare the way two battalions went at the centre and right of the American line.", ["rp_flare", "c075", "c138", "J:c028", "J:c016"], "flare_jp", caveat=TIMES + " The 2,000 is Miller's estimate.",
             tally=[{"label": "Attacking the ridge", "value": "about 2,000", "allegiance": T}],
             advice={"advisorRole": "OPS", "nodeId": "ops_brigade", "said": "The artillery and most of the supplies could not be hauled over that trail and were left behind.", "verdict": "BORNE_OUT"}),
        shot("The company on the knoll threw the first rush back. But the second column found a gap beside it, cut off the end platoon and drove through.", ["rp_gap"], "gap"),
        shot("The Americans bent their flank back along the western slope. Then their shells began to fall: one battery at 21:00, soon a second and a third.", ["rp_gap", "rp_guns"], "refuse_guns", frame=BACK),
     ]},
     {"title": "Into the guns", "when": "13 September, 21:00 to 22:30", "light": "NIGHT", "frame": RIDGE, "shots": [
        shot("The American colonel called the fire closer and closer, until it fell within 200 yards of his own line. The attack went on into it.", ["rp_guns", "c127"], "guns"),
        shot("Small parties got into the forward foxholes and cut the telephone lines, and mortars drummed the ridge.", ["rp_infiltrate"], "infiltrate"),
        shot("At 22:30, after a violent barrage, the attack shifted east. Shouting \"Gas attack!\" in English, the men came out of the jungle through smoke and drove the parachutists back along the ridge.", ["rp_east", "c077"], "east", caveat="Hough and Miller give 22:30; Hoffman has the assault go in at 22:00 across the whole ridge."),
     ]},
     {"title": "The last knoll", "when": "13 to 14 September, 22:30 to 04:00", "light": "NIGHT", "frame": KNOLL, "shots": [
        shot("The raiders in the centre, cut to about sixty and open on three sides, fell back on the last knoll behind a screen of shellfire. Their colonel ordered it held at all costs.", ["rp_sixty", "c143", "rp_hill"], "sixty", frame=RIDGE),
        shot("More than a dozen times the battalions went up the slope. A flare showed the way each time, and each flare gave the American gunners their mark. They fired 1,992 rounds.", ["c071", "rp_flares_ref", "c073"], "dozen", caveat="Hough says more than a dozen attacks, Miller about twelve. Hill 123 is Pacific Wrecks's name for the knoll; the official histories do not number it.", tally=[{"label": "American 105 mm rounds", "value": "1,992", "allegiance": U}]),
        shot("The barrage stood like a wall before the knoll. Those who got through it met rifles and automatic weapons at short range, and then the Marines hand to hand.", ["rp_wall"], "wall"),
        shot("At 04:00 the American reserve began to come up in the dark, a company at a time. Two more attacks were broken by shellfire as the men assembled.", ["rp_reserve", "rp_past"], "reserve", frame=frame("@cam_back", 2.4)),
     ]},
     {"title": "Past the ridge, and the flanks", "when": "13 to 14 September, midnight to daybreak", "light": "NIGHT", "frame": REAR, "shots": [
        shot("The Aoba Battalion, in the second line, passed through and went on past the ridge. A wall of fire stopped it just short of the American division's headquarters, and the attack was called off.", ["rp_nids", "c051"], "aoba", caveat=AOBA),
        shot("At 05:30 a patrol of some thirty got in among the engineers behind the ridge and took two machine-gun posts. At daylight it went back into the jungle, leaving ten dead.", ["rp_patrol", "c080"], "patrol", caveat="Hough alone tells this; the ten are the bodies the Americans buried there."),
        shot("The wings did no better. About midnight two companies struck the wired line on the Ilu plain to the east, and could not break it.", ["c066", "rp_flanks", "rp_nids"], "ilu", frame=frame("@cam_ilu", 2.2),
             caveat="Miller's 'about two companies'; Hough says two reinforced companies. Which unit this was is not settled: Zimmerman names the First Battalion, 124th Infantry, Miller thinks perhaps the Ichiki rear echelon. The defence institute's paper says only that the right and left wings were stopped by barbed wire."),
     ]},
     {"title": "Daylight", "when": "14 September", "light": "DAY", "frame": RIDGE, "shots": [
        shot("By daylight the attacks had dwindled to sniping. Three American P-400s came off the airfield and bombed and strafed the men below the ridge.", ["c082", "rp_p400"], "p400", frame=frame("@cam_back", 3.6)),
        shot("In the west a third force, probably Colonel Oka's, did not strike until that afternoon. It came out of the jungle against a ridge above the coast road and was driven back down the slope.", ["c066", "rp_flanks", "c058"], "oka", frame=frame("@m35", 2.6)),
        shot("That afternoon Kawaguchi admitted failure and ordered the retreat. The brigade went west, cutting a trail round the southern slopes of Mount Austen.", ["rp_admit", "c093", "c131"], "retreat_a", frame=frame("@cam_west", 12),
             caveat="'That afternoon' is Hoffman's. The Japanese monograph has the commander decide on the 15th to concentrate west of the Matanikau and await reinforcements."),
        shot("The march took over a week. The men had gone into battle with a few days' rations, and wounded died along the way.", ["c093", "c094", "c095"], "retreat_b", frame=frame("@cam_west", 12),
             advice={"advisorRole": "OPS", "nodeId": "ops_brigade", "said": "The men came into this with only a few days' rations.", "verdict": "BORNE_OUT"}),
        shot("Of some 2,000 who attacked the ridge, about 600 died on it. The brigade reported 633 killed and 505 wounded; the Marines on the ridge lost 31 killed, 103 wounded and nine missing.", ["c138", "c086", "rp_marine_losses", "J:c017"], "count", frame=KNOLL, caveat=LOSSES + " Hoffman gives about 2,500 men as left for the main assault once a battalion was detailed to the Tenaru.",
             tally=[{"label": "Killed on the ridge", "value": "about 600", "allegiance": T}, {"label": "The brigade's own report", "value": "633 killed, 505 wounded", "allegiance": T}, {"label": "Marines on the ridge", "value": "31 killed, 103 wounded, 9 missing", "allegiance": U}],
             advice={"advisorRole": "OPS", "nodeId": "ops_brigade", "said": "which leaves about twenty-five hundred men for the main assault", "verdict": "BORNE_OUT"}),
     ]},
    ]
    fs = forces(U, T, True)
    # on this side the attackers gather in daylight (scene 1), so the flare shot does not ENTER them
    return {
        "title": "The night of 13 September",
        "otherwise": {"text": "That is not the order history records. Kawaguchi attacked again that night, with his battalions concentrated on the open ground of the ridge. The first night's attack had broken up in the jungle, and he meant not to be bogged down in it again.", "claims": ["J:c028", "J:c024"]},
        "forces": fs,
        "ground": ground(U),
        "scenes": scenes,
        "result": {"text": "The attack failed; the brigade retreated west round Mount Austen, by its own report with 633 killed and 505 wounded.", "claims": ["c082", "c086", "c093"]},
    }

def translate(obj, table):
    if isinstance(obj, list): return [translate(x, table) for x in obj]
    if isinstance(obj, dict):
        return {k: ([table(c) for c in v] if k == "claims" else translate(v, table)) for k, v in obj.items()}
    return obj

def main():
    A = json.load(open(f"research/{ALLIED}/dossier.json")); J = json.load(open(f"research/{JAPAN}/dossier.json"))
    atext = {c["claimId"]: c["text"] for c in A["claims"]}; jid = {c["text"]: c["claimId"] for c in J["claims"]}
    def to_j(c):
        if c.startswith("J:"): return c[2:]
        return jid[atext[c]]
    for bid, rep, table in ((ALLIED, allied(), lambda c: c), (JAPAN, japanese(), to_j)):
        rep = translate(rep, table)
        used = set(json.dumps(rep).replace('"@', '\n@').split('\n')[i].split('"')[0][1:] for i in range(1, json.dumps(rep).count('"@') + 1))
        places = {k: v for k, v in PLACES.items() if k in used}
        json.dump({"briefingId": bid, "places": places, "replay": rep}, open(f"research/{bid}/replay.json", "w"), indent=2, ensure_ascii=False)
        shots = [s for sc in rep["scenes"] for s in sc["shots"]]
        words = sum(len(s["text"].split()) for s in shots)
        print(bid, len(rep["scenes"]), "scenes", len(shots), "shots", words, "words", len(rep["forces"]), "forces", len(places), "places")

main()
