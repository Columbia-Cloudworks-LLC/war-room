"""Writes replay.json for tollense_1250bc__incomers. Edit this, not replay.json; then `npm run stage -- tollense_1250bc__incomers`.

Speculative tier, finds-led (owner's choice, 26 November 2026). No text survives. Act I shows the
finds where they were excavated, one after another (FIND events: the record, unmarked). Act II plays
the excavators' reading of the fight over them: every shot there carries `inference` SCHOLAR, and so
do both forces. Act III gives the rival reading and what is not known. No movement is drawn that a
published reading does not give.
"""
import json, os

def shot(text, claims, events, caveat=None, inferred=None, **more):
    o = {"text": text, "claims": claims, "events": events}
    if caveat: o["caveat"] = caveat
    if inferred: o["inferred"] = [{"sentence": i, "by": by} for i, by in inferred]
    o.update(more)
    return o

def write(briefing_id, places, replay):
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "replay.json")
    json.dump({"briefingId": briefing_id, "places": places, "replay": replay}, open(out, "w"), indent=2, ensure_ascii=False)
    shots = [sh for s in replay["scenes"] for sh in s["shots"]]
    words = sum(len(sh["text"].split()) for sh in shots)
    print(f"{len(shots)} shots, {words} spoken words")

def reading(note): return {"by": "SCHOLAR", "note": note}
GROUP = reading("That a group stood at this causeway and that what followed began here is the excavators' reading, held with different firmness: Uhlig and others (2019) 'suggest' it, Lidke and Lorenz (2019) call it 'likely', and Inselmann and others (2024) say only that the crossing 'might have been the starting point'. Inselmann and others hypothesise that, if there was one large event, the dead at Weltzin 20 are mostly the incoming group.")
OTHERS = reading("Nothing identifies those who attacked: no publication used here says who they were, how many, or from which bank they came. They are drawn at the causeway only because the reading has the fighting begin there, and then following the finds downstream. Jantzen and Lidke (2022) think they may have been a small group striking from a protected position.")

places = {
    "causeway": {"lat": 53.7407, "lon": 13.3125, "label": "The causeway", "from": "gazetteer.md (the project's arithmetic from Weltzin 32; approximate)"},
    "causeway_n": {"lat": 53.7411, "lon": 13.3129, "label": "The causeway", "from": "gazetteer.md, offset so two forces do not stand on one point"},
    "w28": {"lat": 53.7429, "lon": 13.3120, "label": "Weltzin 28", "from": "gazetteer.md (placed by the project from a published distance)"},
    "w32": {"lat": 53.7439, "lon": 13.3121, "label": "Weltzin 32", "from": "gazetteer.md (the excavators' survey, c235)"},
    "w32_s": {"lat": 53.7434, "lon": 13.3121, "label": "Weltzin 32", "from": "gazetteer.md, offset"},
    "w20": {"lat": 53.7452, "lon": 13.3090, "label": "Weltzin 20", "from": "gazetteer.md (placed by the project from published distances)"},
    "w20_s": {"lat": 53.7446, "lon": 13.3102, "label": "Weltzin 20", "from": "gazetteer.md, offset"},
    "w24": {"lat": 53.7587, "lon": 13.3095, "label": "Weltzin 24", "from": "gazetteer.md (placed by the project)"},
    "kessin11": {"lat": 53.7337, "lon": 13.3070, "label": "Kessin 11", "from": "gazetteer.md (placed by the project)"},
    "f_finds": {"lat": 53.7432, "lon": 13.3108, "label": "The crossing and the fan", "from": "frame centre"},
    "f_valley": {"lat": 53.7462, "lon": 13.3090, "label": "The valley", "from": "frame centre"},
}

RIVER = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "river.json")))["segments"]

forces = [
    {"forceId": "group", "label": "The people at the crossing", "allegiance": "FRIENDLY", "kind": "INFANTRY", "featureId": "site_causeway", "claims": ["c132", "c157", "c193", "c185"], "inference": GROUP},
    {"forceId": "others", "label": "Their attackers (not identified)", "allegiance": "ENEMY", "kind": "INFANTRY", "claims": ["c132", "c244"], "inference": OTHERS},
]

scenes = [
    {"title": "What the river gave up", "when": "Excavated from 1996 onward", "light": "DAY",
     "frame": {"center": "@f_finds", "spanKm": 1.1},
     "shots": [
        shot("No word of this day survives. What is known was dug out of the banks of the Tollense, three thousand years afterwards.",
             ["c001", "c032"],
             [{"kind": "NOTE", "at": "@causeway", "text": "The old crossing of the Tollense"}],
             caveat="The first finds were made in the riverbank in 1996 (Lidke and Lorenz 2019). The river drawn is today's: at the crossing the Bronze Age river seems to have run about 60 metres further east."),
        shot("At the old causeway the layer of human bones begins, some of them with wounds, and bronze arrowheads with them.",
             ["c020", "c265", "c235", "c230"],
             [{"kind": "FIND", "at": "@causeway", "text": "The causeway: the bone layer begins", "radiusKm": 0.04}],
             caveat="Find sites Kessin 12 and Weltzin 13 (Lidke and Lorenz 2019). The causeway was by then some six centuries old. No publication used here gives its coordinates: the point is this project's arithmetic, 400 metres upstream of the surveyed position of Weltzin 32, and may be out by a hundred metres or more."),
        shot("Three hundred metres downstream lay a box of working bronze: a chisel, an awl, a knife, broken ingot and scrap. A skull and a rib lay by it.",
             ["c021", "c087", "c089"],
             [{"kind": "FIND", "at": "@w28", "text": "Weltzin 28: the box of bronze"}],
             caveat="Uhlig and others (2019): 31 bronze objects from the riverbed, with fittings that were probably those of a box or bag. They read it as a warrior's belongings and themselves allow that it may be a deliberate deposit. The point is placed by this project from the published distance."),
        shot("Further down, the bones run without a break along sixty metres of the bank. Among them were a ring of gold and two of tin.",
             ["c164", "c083", "c235"],
             [{"kind": "FIND", "at": "@w32", "text": "Weltzin 32: bones along 60 m; gold and tin rings", "radiusKm": 0.03}],
             caveat="Lidke and Lorenz (2019). This is one of two find sites with surveyed coordinates, from the 2022 field-school report."),
        shot("On a fan of higher ground lay the most: more than ten thousand bones, from about ninety people, and almost nothing else with them.",
             ["c014", "c013", "c027", "c018"],
             [{"kind": "FIND", "at": "@w20", "text": "Weltzin 20: about 90 of the dead", "radiusKm": 0.06}],
             caveat="Lidke and Lorenz (2019) and Inselmann and others (2024): about 460 square metres excavated. Its place is this project's, about 330 metres downstream of Weltzin 32 by one paper and about 400 by another."),
        shot("One skull there has a bronze arrowhead through it. An upper arm bone has a flint one driven into the shoulder.",
             ["c108", "c109"],
             [{"kind": "NOTE", "at": "@w20_s", "text": "Arrowheads in bone: one bronze, one flint"}],
             caveat="Inselmann and others (2024). The arm wound was first read as healed; Flohr and colleagues (2015) found no healing on a finer scan and class it as a wound from around the time of death."),
        shot("In all, some twelve and a half thousand bones, from at least a hundred and fifty people, most of them young men. The arrow shafts date them to the early thirteenth century BC.",
             ["c027", "c025", "c032", "c019", "c161", "c163"],
             [{"kind": "FIND", "at": "@kessin11", "text": "Kessin 11: the bone furthest upstream"}, {"kind": "FIND", "at": "@w24", "text": "Weltzin 24: almost no human remains"}],
             caveat="Inselmann and others (2024) for the count, which has grown with the digging: at least 81 by 2010, about 145 by 2018. Uhlig and others (2019) give radiocarbon dates of 1300 to 1250 BC. The stretch of river with finds is put at between two and a half and three and a half kilometres. Both points shown here are placed by this project from published distances.",
             frame={"center": "@f_valley", "spanKm": 3.4},
             tally=[{"label": "Bones recovered", "value": "about 12,500", "allegiance": "NEUTRAL"}, {"label": "People, at least", "value": "150", "allegiance": "NEUTRAL"}]),
     ]},
    {"title": "The excavators' reading", "when": "About 1250 BC; season and hour unknown", "light": "DAY",
     "frame": {"center": "@f_finds", "spanKm": 1.1},
     "shots": [
        shot("The people went out onto the causeway, and there it began.",
             ["c132", "c157", "c193"],
             [{"kind": "ENTER", "force": "group", "to": "@causeway", "end": 0.4}, {"kind": "ENTER", "force": "others", "to": "@causeway_n", "start": 0.4, "end": 0.7}, {"kind": "CLASH", "forces": ["group", "others"], "start": 0.7}],
             caveat="Uhlig and others (2019) suggest it; Lidke and Lorenz (2019) call it likely; Inselmann and others (2024) say only that the crossing might have been the starting point. Who attacked, in what numbers and from which bank, nobody says: the attackers are drawn at the causeway only because the reading has the fighting begin there.",
             inference=reading("The excavators' reading of where the bone layer begins. No decision, and no beginning, is recorded.")),
        shot("It moved north along the river: a running fight, or the flight of a large group breaking into smaller ones.",
             ["c133", "c049", "c132"],
             [{"kind": "MOVE", "force": "group", "to": "@w32", "via": ["@w28"], "pace": "WITHDRAW"}, {"kind": "MOVE", "force": "others", "to": "@w28", "start": 0.25}],
             caveat="The running fight is a hypothetical scenario reported by Lidke and Lorenz (2019). Terberger and others (2018) think the spread of the finds fits better with a flight from the crossing downstream. Uhlig and others read the findspots as groups killed as they moved along the bank. The track drawn follows the find sites on today's channel.",
             inference=reading("Two published readings of the same spread of finds: Lidke and others (2018), as Lidke and Lorenz report them, and Terberger and others (2018)."),
             advice={"advisorRole": "INTEL", "nodeId": "intel_valley", "said": "A body of people down in this valley has few ways to step aside if it is set upon.", "verdict": "BORNE_OUT"}),
        shot("Between the long bank and the fan the finds lie thickest. There the fighting was heavy, and many died.",
             ["c133", "c134"],
             [{"kind": "MOVE", "force": "group", "to": "@w20_s", "pace": "WITHDRAW", "end": 0.6}, {"kind": "MOVE", "force": "others", "to": "@w32_s", "end": 0.6}, {"kind": "FIRE", "force": "others", "target": "group", "weapon": "ARROWS", "start": 0.5}, {"kind": "LOSS", "force": "group", "severity": "HEAVY"}],
             caveat="That the finds are densest between Weltzin 32 and Weltzin 20 is what was dug. That it marks heavy fighting with many casualties is how Lidke and Lorenz (2019) read it.",
             inference=reading("Lidke and Lorenz (2019) read the density of finds as heavy fighting.")),
        shot("On the fan many were struck by arrows, in the trunk and the skull, and some from behind as they fled.",
             ["c111", "c185", "c124", "c112"],
             [{"kind": "MOVE", "force": "group", "to": "@w20", "pace": "WITHDRAW", "end": 0.4}, {"kind": "FIRE", "force": "others", "target": "group", "weapon": "ARROWS"}, {"kind": "LOSS", "force": "group", "severity": "RUINOUS"}, {"kind": "ROUT", "force": "group", "start": 0.7}],
             caveat="Inselmann and others (2024): cuts probably made by arrows, and marks on the back of bones that suggest people struck in flight. The arrowheads at this site are mostly of the region's own types, from which they hypothesise that the dead here are mostly the incoming group. Lidke and Lorenz (2019) also list stab and cut wounds, and blows probably from clubs.",
             inference=reading("Inselmann and others (2024) read the lesions and the arrowhead types at Weltzin 20.")),
        shot("Then the dead were stripped. On the fan almost nothing was left with them; the rings stayed with bodies that lay in the river.",
             ["c134", "c083", "c241", "c199"],
             [{"kind": "MOVE", "force": "others", "to": "@w20_s"}],
             caveat="Lidke and Lorenz (2019) read the near absence of other finds at Weltzin 20 as thorough looting, and the rings at Weltzin 32 as belongings out of reach under water. Uhlig and others (2019) read many of the bronzes in the valley as offerings made afterwards.",
             inference=reading("Lidke and Lorenz (2019) read what was and was not found with the bones.")),
        shot("Whoever won may have carried their own dead away, to bury them elsewhere.",
             ["c196"],
             [{"kind": "NOTE", "at": "@w20", "text": "No graves in the valley"}, {"kind": "HOLD", "force": "others"}],
             caveat="Terberger and others (2018) think it conceivable, even to be expected; they do not say which side won. Uhlig and others (2019) note no formal burials in the valley.",
             inference=reading("Terberger and others (2018).")),
     ]},
    {"title": "What is not known", "when": "The reading and its rival", "light": "DAY",
     "frame": {"center": "@f_finds", "spanKm": 1.1},
     "shots": [
        shot("A second reading sets no battle of armies here: a caravan of travellers from more than one country, carrying goods, set upon at the crossing by a small group.",
             ["c244", "c245"],
             [{"kind": "NOTE", "at": "@causeway", "text": "Or: a caravan attacked at the crossing (Jantzen and Lidke)"}],
             caveat="Jantzen and Lidke (2022), who say it cannot be proven, and who think an invading army from the south more likely an intuitive certainty than secure knowledge. They hold a major violent conflict in the valley to be largely undisputed.",
             inference=reading("Jantzen and Lidke (2022), the 'caravan hypothesis'.")),
        shot("How many fought is not known. Nor is who they were, who won, or what was decided at the causeway.",
             ["c258", "c213", "c206"],
             [{"kind": "NOTE", "at": "@w32", "text": "Numbers, sides and victor: not known"}],
             caveat="Hamburg's release of 2018 quotes Frank Nikulka that how large the groups were is factually not yet known. Terberger and others (2018) offer, as a working hypothesis, 400 to 550 dead in the valley and at least 1,600 to 2,200 fighters, assuming one in four was killed; they cannot exclude repeated events, though they think one main event very probable."),
     ]},
]

write("tollense_1250bc__incomers", places, {
    "title": "What the river gave up",
    "otherwise": {"text": "No order is recorded here, for no text survives at all. The excavators read the finds as a group that went onto the causeway, where the violence began. That reading is the course played out, because the bones begin at the crossing.", "claims": ["c132", "c157", "c193", "c020"],
                  "inference": reading("That the group went onto the causeway and that the violence began there is the reading of Uhlig and others (2019) and Lidke and Lorenz (2019); Inselmann and others (2024) say only 'might'.")},
    "forces": forces,
    "ground": {"note": "The river is drawn on today's channel, from OpenStreetMap. In the Bronze Age it seems to have run about 60 metres further east at the crossing, and today's river zone seems to have been swampy lowland.", "claims": ["c229"],
               "marks": [dict({"shape": "LINE", "points": [{"lat": a, "lon": b} for a, b in seg["path"]]}, **({"label": "The Tollense (today's channel)"} if i == 0 else {})) for i, seg in enumerate(RIVER)]},
    "scenes": scenes,
    "result": {"text": "At least a hundred and fifty dead lie counted in the river's banks; how they came there is a reading of the bones.", "claims": ["c027", "c132"],
               "inference": reading("The count is the excavators' minimum; everything said of the fight is their reading.")},
})
