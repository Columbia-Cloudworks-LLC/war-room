"""Writes replay.json for megiddo_1457bc__egyptian. Edit this, not replay.json; then `npm run stage -- megiddo_1457bc__egyptian`.

Speculative tier: a sentence that is a scholar's reading is listed in the shot's `inferred`
(0-based sentence index), and the shot's `caveat` says whose reading it is.
"""
import json, os

S = "SCHOLAR"

def shot(text, claims, events, caveat=None, inferred=None, **more):
    o = {"text": text, "claims": claims, "events": events}
    if caveat: o["caveat"] = caveat
    if inferred: o["inferred"] = [{"sentence": i, "by": by} for i, by in inferred]
    o.update(more)
    return o

places = {
    "yehem": {"lat": 32.368364, "lon": 35.030288, "label": "Yehem (near Yemma?)", "from": "gazetteer.md"},
    "yehem_rear": {"lat": 32.362, "lon": 35.026, "label": "Yehem", "from": "gazetteer.md, offset so two forces do not stand on one point"},
    "asawir": {"lat": 32.482077, "lon": 35.019416, "label": "Tell el-Asawir", "from": "gazetteer.md"},
    "ain_arah": {"lat": 32.505951, "lon": 35.078758, "label": "'Ain 'Arah", "from": "gazetteer.md"},
    "aruna": {"lat": 32.496551, "lon": 35.095558, "label": "Aruna ('Ar'arah?)", "from": "gazetteer.md"},
    "aruna_rear": {"lat": 32.4935, "lon": 35.0885, "label": "Aruna", "from": "gazetteer.md, offset along the road"},
    "ain_ibrahim": {"lat": 32.535632, "lon": 35.146172, "label": "'Ain Ibrahim", "from": "gazetteer.md"},
    "lejjun": {"lat": 32.571714, "lon": 35.176385, "label": "The mouth of the road", "from": "gazetteer.md (Lejjun)"},
    "mouth_in": {"lat": 32.5655, "lon": 35.1715, "label": "The mouth of the road", "from": "gazetteer.md, just inside Lejjun on the road"},
    "camp_kina": {"lat": 32.5755, "lon": 35.1790, "label": "Camp by the Kina", "from": "gazetteer.md (Nelson, c151; approximate)"},
    "camp_kina_w": {"lat": 32.5742, "lon": 35.1762, "label": "Camp by the Kina", "from": "gazetteer.md, offset"},
    "taanach": {"lat": 32.523658, "lon": 35.217745, "label": "Taanach", "from": "gazetteer.md"},
    "megiddo": {"lat": 32.585482, "lon": 35.184072, "label": "Megiddo", "from": "gazetteer.md"},
    "enemy_camp": {"lat": 32.5810, "lon": 35.1840, "label": "The enemy's camp (Nelson)", "from": "gazetteer.md (Nelson, c166; approximate)"},
    "south_wing": {"lat": 32.5715, "lon": 35.1860, "label": "Southern wing", "from": "c173: a hill south of the brook of Kina; the point is this project's placing"},
    "north_wing": {"lat": 32.5950, "lon": 35.1720, "label": "Northern wing", "from": "gazetteer.md (c173; the distance is the project's placing)"},
    "king_out": {"lat": 32.5772, "lon": 35.1812, "label": "The king", "from": "between the camp and the enemy's camp; a track point"},
    "field": {"lat": 32.5795, "lon": 35.1832, "label": "The field", "from": "between the camp by the Kina and the mound; a track point"},
    "ring_s": {"lat": 32.5812, "lon": 35.1850, "label": "South of the town", "from": "0.5 km from the mound; a formation point"},
    "ring_n": {"lat": 32.5898, "lon": 35.1832, "label": "North of the town", "from": "0.5 km from the mound; a formation point"},
    "ring_w": {"lat": 32.5858, "lon": 35.1790, "label": "West of the town", "from": "0.5 km from the mound; a formation point"},
    "ring_e": {"lat": 32.5852, "lon": 35.1893, "label": "East of the town", "from": "0.5 km from the mound; a formation point"},
    "chiefs_out": {"lat": 32.5832, "lon": 35.1822, "label": "The chiefs", "from": "outside the mound; a track point"},
    "f_march": {"lat": 32.475, "lon": 35.105, "label": "The ridge", "from": "frame centre"},
    "f_pass": {"lat": 32.535, "lon": 35.135, "label": "The pass", "from": "frame centre"},
    "f_wings": {"lat": 32.552, "lon": 35.188, "label": "Megiddo and Taanach", "from": "frame centre"},
    "f_field": {"lat": 32.5815, "lon": 35.181, "label": "Megiddo", "from": "frame centre"},
}

forces = [
    {"forceId": "king", "label": "The king, at the head", "allegiance": "FRIENDLY", "kind": "CAVALRY", "position": "@yehem", "featureId": "zone_yehem", "claims": ["c007", "c030"]},
    {"forceId": "army", "label": "The army", "allegiance": "FRIENDLY", "kind": "INFANTRY", "position": "@yehem_rear", "claims": ["c007", "c246"]},
    {"forceId": "south", "label": "Southern wing", "allegiance": "FRIENDLY", "kind": "INFANTRY", "claims": ["c173"]},
    {"forceId": "north", "label": "Northern wing", "allegiance": "FRIENDLY", "kind": "INFANTRY", "claims": ["c173"]},
    {"forceId": "enemy", "label": "The enemy of Kadesh and the chiefs", "allegiance": "ENEMY", "kind": "CAVALRY", "position": "@megiddo", "featureId": "site_megiddo", "claims": ["c085", "c056"]},
    {"forceId": "chiefs", "label": "The chiefs", "allegiance": "ENEMY", "kind": "PEOPLE", "claims": ["c183"]},
]

scenes = [
    {"title": "The oath at Yehem", "when": "Year 23, first month of the third season, day 16 or soon after", "light": "DAY",
     "frame": {"center": "@f_march", "spanKm": 34},
     "shots": [
        shot("The king swore by Re, and by his father Amon, that he would go by the road of Aruna. Let him who will take the other roads, he said, and let him who will follow me.",
             ["c026", "c027", "c060"],
             [{"kind": "NOTE", "at": "@yehem", "text": "The council"}, {"kind": "HOLD", "force": "king"}],
             caveat="The words are the Annals' in Breasted's translation (1906); \"I swear\" is restored. The Annals were cut on the wall at Karnak some twenty years later, at the king's order. Nelson (1913) doubts that the council need have met on day 16 itself: he reads that date as the arrival at Yehem. Yehem is plotted near the modern Yamma, which Nelson himself calls little more than guesswork."),
        shot("The officers answered that they were his following, as the servant is behind his master. He swore that none should go before him, and led the army out himself, horse behind horse.",
             ["c029", "c030"],
             [{"kind": "MOVE", "force": "king", "to": "@asawir"}, {"kind": "MOVE", "force": "army", "to": "@yehem", "start": 0.3}],
             caveat="The Annals, in Breasted's translation; the lines are partly broken. Nelson (1913) suspects that the officers' dismay is heightened to set off the king. That the road by Aruna is the road from Tell el-Asawir up the Wadi 'Arah is Nelson's identification, and the track drawn follows it.",
             advice={"advisorRole": "OPS", "nodeId": "ops_council", "said": "Will not horse come behind horse, and man behind man likewise?", "verdict": "BORNE_OUT"}),
     ]},
    {"title": "The road by Aruna", "when": "Days 19 and 20 of the month", "light": "DAY",
     "frame": {"center": "@f_pass", "spanKm": 17},
     "shots": [
        shot("On day nineteen the royal tent stood at the city of Aruna.",
             ["c032", "c130"],
             [{"kind": "MOVE", "force": "king", "to": "@aruna", "via": ["@ain_arah"]}, {"kind": "MOVE", "force": "army", "to": "@aruna_rear", "via": ["@asawir", "@ain_arah"]}, {"kind": "NOTE", "at": "@aruna", "text": "Day 19: the royal tent"}],
             caveat="The Annals give the day and the place. That Aruna is the modern 'Ar'arah is Nelson's identification (1913)."),
        shot("Next day the column stretched as the officers had feared. The rear was still at Aruna when the front came out and filled the opening of the valley.",
             ["c119", "c246", "c032"],
             [{"kind": "MOVE", "force": "king", "to": "@mouth_in", "via": ["@ain_ibrahim"]}, {"kind": "HOLD", "force": "army"}, {"kind": "NOTE", "at": "@aruna", "text": "The rear, still at Aruna"}],
             caveat="The Annals, in Breasted's translation; the valley's name is lost. Breasted reads the broken lines before this as some encounter with the enemy in the mountains, a reading he says earlier historians missed; five lines are lost there, and nothing of a fight is told here."),
        shot("The officers begged the king to guard the rear and let it come up. He halted outside and waited there until the army was out.",
             ["c170", "c246"],
             [{"kind": "MOVE", "force": "king", "to": "@lejjun", "end": 0.3}, {"kind": "MOVE", "force": "army", "to": "@mouth_in", "via": ["@ain_ibrahim"]}],
             caveat="The Annals, in Breasted's translation. The mouth of the road is plotted at Lejjun, where Nelson (1913) puts it."),
        shot("No enemy barred the way out. A southern wing stood at Taanach, where the other road comes out, and the army camped unmolested.",
             ["c115", "c161", "c172", "c116", "c165"],
             [{"kind": "NOTE", "at": "@taanach", "text": "A southern wing (the enemy's, as Breasted reads it)"}, {"kind": "NOTE", "at": "@lejjun", "text": "Enemy said to be waiting: none recorded"}, {"kind": "HOLD", "force": "king"}],
             caveat="A reading, not the record. The Annals' broken lines say only \"The southern wing was in Taanach\". Breasted (1906) argues that the wing was the enemy's, since the Egyptians could not have had a wing there while filing through the Megiddo road, and notes that the army came out safely and camped unmolested. Nelson (1913) concludes that the enemy had expected the Egyptians by the road towards Taanach, with their main body four or five miles off in that direction. Nothing survives from the enemy's side.",
             inferred=[(0, S), (1, S)],
             frame={"center": "@f_wings", "spanKm": 14},
             advice={"advisorRole": "OPS", "nodeId": "ops_council", "said": "It is said that the enemy is there, waiting.", "verdict": "WRONG"}),
        shot("When the front reached the way out, the shadow had turned. The king came to the bank of the brook of Kina, south of Megiddo, as the seventh hour was turning.",
             ["c171", "c120", "c151", "c172"],
             [{"kind": "MOVE", "force": "king", "to": "@camp_kina"}, {"kind": "MOVE", "force": "army", "to": "@camp_kina_w"}, {"kind": "NOTE", "at": "@camp_kina", "text": "Camp by the Kina (Nelson's placing)"}],
             caveat="The Annals, in Breasted's translation; he makes the seventh hour about one in the afternoon. The Annals bring the king to the bank of the Kina; where the camp lay on it is Nelson's reading (1913), and the point drawn is approximate. The stream the modern map names Nahal Qeni is taken here, by its name, to be the Kina.",
             frame={"center": "@f_field", "spanKm": 6}),
     ]},
    {"title": "The feast of the new moon", "when": "Day 21 of the month, the day of the feast of the new moon", "light": "DAY",
     "frame": {"center": "@f_field", "spanKm": 5},
     "shots": [
        shot("On day twenty-one, the day of the feast of the new moon, the king went out in a chariot of electrum.",
             ["c173", "c034"],
             [{"kind": "MOVE", "force": "king", "to": "@king_out"}],
             caveat="The Annals, in Breasted's translation."),
        shot("His southern wing stood on a hill south of the brook of Kina, and his northern wing at the north-west of Megiddo. The enemy's camp lay on a mound between the army and the town.",
             ["c173", "c166"],
             [{"kind": "ENTER", "force": "south", "outOf": "army", "to": "@south_wing", "end": 0.6}, {"kind": "ENTER", "force": "north", "outOf": "army", "to": "@north_wing", "end": 0.6}, {"kind": "MOVE", "force": "enemy", "to": "@enemy_camp", "start": 0.5}],
             caveat="The wings are the Annals' own words; how far from the town each stood is not recorded, and the two points are this project's placing. The enemy's camp is Nelson's inference (1913): the mound just south of Megiddo is easily defended, and the Egyptians stopped to plunder a camp that day. The Annals do not say where it stood, and Nelson adds that of what went on there the Annalist gives no information.",
             inferred=[(1, S)]),
        shot("The enemy fled headlong to Megiddo. They left their horses on the field, and their chariots of gold and silver.",
             ["c176"],
             [{"kind": "MOVE", "force": "king", "to": "@field", "pace": "CHARGE", "end": 0.6}, {"kind": "MOVE", "force": "army", "to": "@king_out", "pace": "CHARGE", "end": 0.7}, {"kind": "ROUT", "force": "enemy", "to": "@megiddo", "start": 0.35}],
             caveat="The Annals, in Breasted's translation. They tell the flight and nothing of how the lines met: the advance drawn is a reconstruction."),
        shot("The people of the town had shut it against them. They hauled the fugitives up into it by their clothing.",
             ["c176"],
             [{"kind": "NOTE", "at": "@megiddo", "text": "Hauled up by their clothing"}, {"kind": "HOLD", "force": "king"}],
             caveat="The Annals, in Breasted's translation."),
        shot("The army gave its heart to plunder. But for that, the king's own record says, it would have taken Megiddo at that moment.",
             ["c177", "c157", "c166"],
             [{"kind": "MOVE", "force": "army", "to": "@enemy_camp"}, {"kind": "MOVE", "force": "south", "to": "@field"}, {"kind": "NOTE", "at": "@enemy_camp", "text": "The plunder"}],
             caveat="The Annals, in Breasted's translation; the word \"captured\" is restored by him. That the plunder was of a camp on this mound is Nelson's reading (1913)."),
        shot("The king told his men that every chief of every country in revolt was inside. To take Megiddo, he said, was to take a thousand cities.",
             ["c178"],
             [{"kind": "MOVE", "force": "king", "to": "@ring_s"}],
             caveat="The Annals, in Breasted's translation; the passage is damaged and part of the king's words is lost.",
             advice={"advisorRole": "INTEL", "nodeId": "intel_enemy", "said": "He has gathered to himself the chiefs of the countries which are on the water of Egypt, and as far as Naharin.", "verdict": "BORNE_OUT"}),
     ]},
    {"title": "The wall of green timber", "when": "After day 21; the length of the siege is not recorded", "light": "DAY",
     "frame": {"center": "@megiddo", "spanKm": 3.2},
     "shots": [
        shot("The army walled the town about with green timber, cut from all their pleasant trees. They named the enclosure Menkheperre is the Surrounder of the Asiatics.",
             ["c180"],
             [{"kind": "MOVE", "force": "north", "to": "@ring_n"}, {"kind": "MOVE", "force": "south", "to": "@ring_e"}, {"kind": "MOVE", "force": "army", "to": "@ring_w"}, {"kind": "NOTE", "at": "@megiddo", "text": "Walled about with green timber"}],
             caveat="The Annals, in Breasted's translation; Menkheperre is the king's throne name. Where the timber wall ran is not recorded, so none is drawn: the army is shown standing round the mound."),
        shot("What was done there was written down each day, and then on a roll of leather in the temple of Amon.",
             ["c182"],
             [{"kind": "HOLD", "force": "king"}],
             caveat="The Annals, in Breasted's translation; his note says the royal secretary Thaneni apparently kept the record."),
        shot("How long the town held out is not recorded. A month would have been ample, and hunger, not thirst, probably ended it.",
             ["c184"],
             [{"kind": "HOLD", "force": "army"}, {"kind": "NOTE", "at": "@megiddo", "text": "Length of the siege: not recorded"}],
             caveat="The month and the hunger are Nelson's (1913), who calls his estimate at best conjecture: he reckons back from a feast in Thebes that he takes as the next fixed date.",
             inferred=[(1, S)]),
        shot("The chiefs of the country came out to render their portions: silver and gold, lapis lazuli and malachite, grain, wine and cattle for the army.",
             ["c183"],
             [{"kind": "ENTER", "force": "chiefs", "outOf": "enemy", "to": "@chiefs_out"}],
             caveat="The Annals, in Breasted's translation."),
        shot("The leaders of the allies were not among the prisoners. The delay for plunder had been long enough to let them escape.",
             ["c179"],
             [{"kind": "HOLD", "force": "chiefs"}, {"kind": "NOTE", "at": "@megiddo", "text": "The leaders: gone (Nelson)"}],
             caveat="Nelson's reading (1913). The Annals have the king say on the day of the battle that every chief was inside; they do not say who was taken when the town yielded.",
             inferred=[(0, S), (1, S)]),
        shot("The scribes counted the spoil of Megiddo: 340 living prisoners and 83 hands, 2,041 mares, 924 chariots, 200 suits of armour and 502 bows.",
             ["c187", "c188", "c189"],
             [{"kind": "HOLD", "force": "king"}, {"kind": "NOTE", "at": "@megiddo", "text": "Spoil of Megiddo"}],
             caveat="The Annals' list headed \"Spoil of Megiddo\", in Breasted's translation. Hands were cut from the slain. The chariots are 892 of the army and two of the chiefs, with a gap that Breasted fills with 30 to reach the total of 924 that the list itself gives.",
             tally=[{"label": "Living prisoners", "value": "340", "allegiance": "ENEMY"}, {"label": "Hands of the slain", "value": "83", "allegiance": "ENEMY"}, {"label": "Chariots taken", "value": "924", "allegiance": "ENEMY"}, {"label": "Mares taken", "value": "2,041", "allegiance": "ENEMY"}]),
     ]},
]

replay = {
    "title": "By the road of Aruna",
    "otherwise": {"text": "The Annals record another order. The king chose the road by Aruna, and went at the head of his army. If he took another road, he said, the enemies whom Re detests would think that he had begun to be afraid of them.", "claims": ["c026", "c028", "c030"]},
    "forces": forces,
    "scenes": scenes,
    "result": {"text": "The enemy fled into Megiddo, and the town was walled about until its chiefs came out to yield.", "claims": ["c176", "c180", "c183"]},
}

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "replay.json")
json.dump({"briefingId": "megiddo_1457bc__egyptian", "places": places, "replay": replay}, open(out, "w"), indent=2, ensure_ascii=False)
n = sum(len(s["shots"]) for s in scenes)
w = sum(len(sh["text"].split()) for s in scenes for sh in s["shots"])
print(f"{n} shots, {w} spoken words")
