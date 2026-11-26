"""Writes replay.json for troy_landing_1194bc__achaean. Edit this, not replay.json; then `npm run stage -- troy_landing_1194bc__achaean`.

Legendary tier: told in the story's present tense from the earliest tellings (the Iliad, and the
Cypria as Proclus summarises it); the variants are in each shot's `caveat`. The skin speaks the
briefing's `legend` first and tags every shot with it.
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

SHORE = {"by": "SCHOLAR", "note": "No text says where on the coast the host came in. The landing is drawn where the briefing plots it, following Strabo, who puts the Naval Station near Sigeum, twenty stadia from the Ilium of his day; a University of Delaware report on Kraft's work (2003) says he appears to have reckoned that distance correctly. The rival reading moors the ships at Beşik Bay. The coast drawn is today's: Kraft and colleagues (2001) put a bay where the plain north of Hisarlik now lies, with the shore within about a kilometre of Troy."}
ILIOS = {"by": "SCHOLAR", "note": "The poems name the city Ilios and give it no place on a modern map. It is drawn at the mound of Hisarlik, which Rose says had been identified as the place of the Trojan War by the seventh century BC; Strabo denied that the Ilium of his day stood where Homer's city had."}

places = {
    "fleet": {"lat": 40.030, "lon": 26.235, "label": "The fleet, standing off", "from": "the briefing's zone_fleet (this project's placing, in open water)"},
    "inshore": {"lat": 40.0125, "lon": 26.2190, "label": "Inshore", "from": "open water off today's shore; a track point"},
    "beach": {"lat": 40.0030, "lon": 26.2120, "label": "The shore", "from": "today's shore north of the briefing's shore circle; the point is this project's"},
    "beach_e": {"lat": 40.0025, "lon": 26.2175, "label": "The shore", "from": "today's shore; a formation point"},
    "trojans": {"lat": 39.9995, "lon": 26.2135, "label": "The Trojans in arms", "from": "just inland of the beach point; a formation point inside the briefing's shore circle"},
    "camp": {"lat": 39.97812, "lon": 26.195977, "label": "The camp (a reading)", "from": "gazetteer.md (Kumtepe: the centre of the briefing's shore circle)"},
    "camp_e": {"lat": 39.9800, "lon": 26.2020, "label": "The camp", "from": "gazetteer.md, offset"},
    "ilios": {"lat": 39.957362, "lon": 26.238011, "label": "Ilios", "from": "gazetteer.md"},
    "before_ilios": {"lat": 39.9592, "lon": 26.2340, "label": "Before Ilios", "from": "a track point"},
    "gate": {"lat": 39.9582, "lon": 26.2362, "label": "Before Ilios", "from": "a track point"},
    "country": {"lat": 39.9300, "lon": 26.2700, "label": "The country round about", "from": "a track point: no text places the raids"},
    "elaeus": {"lat": 40.054457, "lon": 26.223326, "label": "Elaeus", "from": "gazetteer.md"},
    "f_landing": {"lat": 40.012, "lon": 26.220, "label": "The shore", "from": "frame centre"},
    "f_plain": {"lat": 39.985, "lon": 26.218, "label": "The plain", "from": "frame centre"},
    "f_strait": {"lat": 40.005, "lon": 26.222, "label": "The strait", "from": "frame centre"},
}

forces = [
    {"forceId": "fleet", "label": "The Achaean ships", "allegiance": "FRIENDLY", "kind": "WARSHIP", "position": "@fleet", "featureId": "zone_fleet", "claims": ["c036", "c301", "c331"], "inference": SHORE},
    {"forceId": "protesilaus", "label": "Protesilaus", "allegiance": "FRIENDLY", "kind": "INFANTRY", "claims": ["c162", "c012"]},
    {"forceId": "myrmidons", "label": "Achilles and the Myrmidons", "allegiance": "FRIENDLY", "kind": "INFANTRY", "claims": ["c047", "c102"]},
    {"forceId": "host", "label": "The Achaean host", "allegiance": "FRIENDLY", "kind": "INFANTRY", "claims": ["c197"]},
    {"forceId": "envoys", "label": "The envoys", "allegiance": "FRIENDLY", "kind": "PEOPLE", "claims": ["c197"]},
    {"forceId": "trojans", "label": "The Trojans in arms", "allegiance": "ENEMY", "kind": "INFANTRY", "position": "@trojans", "featureId": "zone_shore", "claims": ["c043", "c301", "c328"], "inference": SHORE},
]

scenes = [
    {"title": "The first ashore", "when": "The day of the landing; no text gives the hour", "light": "DAY",
     "frame": {"center": "@f_landing", "spanKm": 5},
     "shots": [
        shot("The Achaeans try to land. The Trojans stand in arms at the sea, to prevent them.",
             ["c196", "c043", "c328", "c301"],
             [{"kind": "MOVE", "force": "fleet", "to": "@inshore"}, {"kind": "HOLD", "force": "trojans"}],
             caveat="Proclus's summary of the Cypria (Evelyn-White); that the Trojans had word of the fleet, marched to the sea and threw stones is Apollodorus. Where on the coast this was is in no text: it is drawn by Strabo's Naval Station, on today's shore, and Kraft and colleagues (2001) hold that the shore then ran within about a kilometre of Troy, across what is now plain."),
        shot("Protesilaus, leader of the men of Phylace, leaps from his ship, by far the first of the Achaeans.",
             ["c162", "c012", "c036", "c205"],
             [{"kind": "ENTER", "force": "protesilaus", "outOf": "fleet", "to": "@beach"}],
             caveat="The Iliad (2.698-702, Murray), which knows no oracle. Hyginus has the others delaying, and names him Iolaus, called Protesilaus afterwards because he was the first to die. Ausonius, born about AD 310, adds that Odysseus leapt down upon his own shield, so that his was not the first foot on Trojan soil."),
        shot("Hector kills him. His wife is left in Phylace, and his house half built.",
             ["c196", "c162", "c046", "c049", "c213", "c116", "c034"],
             [{"kind": "CLASH", "forces": ["protesilaus", "trojans"], "end": 0.6}, {"kind": "FALL", "name": "Protesilaus", "fate": "KILLED", "force": "protesilaus"}, {"kind": "DESTROY", "force": "protesilaus", "how": "DESTROYED"}],
             caveat="Hector is the Cypria's, in Proclus's summary. The Iliad, the older poem, says only a Dardanian warrior, and gives the wife and the house. Dictys says Aeneas; Quintus of Smyrna, in Way's translation, Cycnus; Frazer reports Achates and Euphorbus from others. Apollodorus has him kill not a few before he falls. The foretelling is late: Thetis's charge to Achilles is Apollodorus's, and an oracle to the host first appears in Ovid and Hyginus.",
             advice={"advisorRole": "OPS", "nodeId": "ops_shore", "said": "The first to land, she says, will be the first to die.", "verdict": "BORNE_OUT"}),
        shot("Then Achilles kills Cycnus, the son of Poseidon, and drives the Trojans back.",
             ["c196", "c047"],
             [{"kind": "ENTER", "force": "myrmidons", "outOf": "fleet", "to": "@beach_e", "end": 0.4}, {"kind": "CLASH", "forces": ["myrmidons", "trojans"], "start": 0.4, "end": 0.75}, {"kind": "FALL", "name": "Cycnus", "fate": "KILLED", "force": "trojans"}, {"kind": "ROUT", "force": "trojans", "to": "@ilios", "start": 0.7}],
             caveat="Proclus's summary of the Cypria. Apollodorus has Achilles land with the Myrmidons on Protesilaus's death and kill Cycnus with a stone to the head, and the Trojans flee to the city."),
     ]},
    {"title": "The dead and the envoys", "when": "After the landing", "light": "DAY",
     "frame": {"center": "@f_plain", "spanKm": 9},
     "shots": [
        shot("The Achaeans take up their dead, and draw up the ships.",
             ["c197", "c047"],
             [{"kind": "MOVE", "force": "fleet", "to": "@beach"}, {"kind": "ENTER", "force": "host", "outOf": "fleet", "to": "@camp", "start": 0.3}, {"kind": "MOVE", "force": "myrmidons", "to": "@camp_e", "start": 0.3}],
             caveat="The dead are in Proclus's summary of the Cypria; the ships drawn up are Apollodorus's. The camp is drawn at the centre of the briefing's shore circle, a reading of Strabo."),
        shot("Only then do they send envoys to the city, to demand Helen and the treasure. The Trojans refuse.",
             ["c197", "c023", "c029", "c031", "c032", "c033"],
             [{"kind": "ENTER", "force": "envoys", "outOf": "host", "to": "@gate", "end": 0.6}, {"kind": "RALLY", "force": "trojans", "start": 0.5}],
             caveat="The order of events is the Cypria's, in Proclus's summary. Apollodorus sends Odysseus and Menelaus before any man lands, and has the Trojans threaten to kill them. The Iliad knows the embassy, and that Antimachus bade the Trojans kill Menelaus, but gives it no date. Dares sends Diomedes and Odysseus from Tenedos; Dictys puts an embassy before the host was gathered at all."),
     ]},
    {"title": "The war", "when": "The years that follow", "light": "DAY",
     "frame": {"center": "@f_plain", "spanKm": 9},
     "shots": [
        shot("So the Achaeans first assault the city.",
             ["c197"],
             [{"kind": "LEAVE", "force": "envoys", "to": "@camp", "end": 0.3}, {"kind": "MOVE", "force": "host", "to": "@before_ilios", "pace": "CHARGE"}, {"kind": "CLASH", "forces": ["host", "trojans"], "start": 0.7}],
             caveat="Proclus's summary of the Cypria. How they went from the shore to the walls is not told; the track is a reconstruction."),
        shot("Then they lay waste the country and the cities round about.",
             ["c197", "c198"],
             [{"kind": "MOVE", "force": "host", "to": "@camp", "pace": "WITHDRAW"}, {"kind": "MOVE", "force": "myrmidons", "to": "@country"}, {"kind": "BURN", "at": "@country"}],
             caveat="Proclus's summary of the Cypria, which goes on to name Lyrnessus and Pedasus, sacked by Achilles. No text used here places the raids: the track and the fire stand for the country round, not for any place."),
        shot("In time the Achaeans wish to go home, and Achilles restrains them.",
             ["c198"],
             [{"kind": "MOVE", "force": "myrmidons", "to": "@camp_e"}, {"kind": "HOLD", "force": "host"}],
             caveat="Proclus's summary of the Cypria (Evelyn-White)."),
        shot("The story keeps the count that Calchas read from the sign at Aulis: the city is sacked in the tenth year.",
             ["c247", "c095"],
             [{"kind": "NOTE", "at": "@ilios", "text": "Sacked in the tenth year (Iliad 12.15)"}, {"kind": "HOLD", "force": "host"}],
             caveat="The Iliad (12.15 and 2.322-329, Murray). No text found gives the landing a date of its own.",
             advice={"advisorRole": "WEATHER", "nodeId": "omens", "said": "for so many years shall we make war here, and in the tenth we shall take the city.", "verdict": "BORNE_OUT"}),
     ]},
    {"title": "What is on the ground", "when": "The fifth century BC, and the excavations", "light": "DAY",
     "frame": {"center": "@f_strait", "spanKm": 15},
     "shots": [
        shot("So the poets tell it. Herodotus, in the fifth century BC, knew a tomb of Protesilaus at Elaeus, across the strait, with a precinct full of treasure.",
             ["c238", "c290"],
             [{"kind": "NOTE", "at": "@elaeus", "text": "Elaeus: the tomb of Protesilaus (Herodotus)"}, {"kind": "HOLD", "force": "host"}],
             caveat="Herodotus (9.116, Godley); Strabo places the sanctuary there, opposite the Sigeian promontory. That is a record of a shrine, eight centuries after the date the Greeks later gave the war, not of a man."),
        shot("At Hisarlik the excavators found a settlement destroyed by attack about twelve hundred BC, and nothing to say who the attackers were.",
             ["c359", "c363", "c354"],
             [{"kind": "NOTE", "at": "@ilios", "text": "Hisarlik: destroyed by attack, c. 1200 BC (Rose)"}, {"kind": "HOLD", "force": "host"}],
             caveat="Rose (2004), who says the destruction level does not give the identity of the attackers; Korfmann (2004) says a lost war about 1180 BC is not thereby the Trojan War. Rose also reports that the mound had been taken for the place of the Trojan War by the seventh century BC.",
             inference={"by": "SCHOLAR", "note": "The excavators' reading of the seventh settlement at Hisarlik: Rose (2004) and Korfmann (2004)."}),
     ]},
]

write("troy_landing_1194bc__achaean", places, {
    "title": "The first man ashore",
    "otherwise": {"text": "The story tells another order. In its earliest tellings the host lands at once, and sends to demand Helen only after the dead are taken up. No telling used here gives a reason, or has Agamemnon give the order.", "claims": ["c196", "c197"],
                  "inference": {"by": "PROJECT", "note": "None of the tellings records a council off the shore or an order by Agamemnon. Seating him as the one who decides is this project's staging; the course played is the one the Cypria's summary gives the host."}},
    "forces": forces,
    "scenes": scenes,
    "result": {"text": "In the story Protesilaus is the first ashore and the first to die, and the war lasts until the tenth year.", "claims": ["c162", "c247"]},
})
