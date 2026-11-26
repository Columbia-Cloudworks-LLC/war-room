"""Writes replay.json for troy_horse_1184bc__trojan. Edit this, not replay.json; then `npm run stage -- troy_horse_1184bc__trojan`.

Legendary tier: the telling is in the story's present tense, and every unmarked sentence is what the
ancient text cited tells (the earliest where they differ; the variants are in `caveat`). The skin
speaks the briefing's `legend` before the first shot and tags every shot with it. A modern
identification (Hisarlik, where the ships lay) is a marked SCHOLAR reading on the force that stands there.
"""
import json, os

def shot(text, claims, events, caveat=None, inferred=None, **more):
    o = {"text": text, "claims": claims, "events": events}
    if caveat: o["caveat"] = caveat
    if inferred: o["inferred"] = [{"sentence": i, "by": by} for i, by in inferred]
    o.update(more)
    return o

ILIOS = {"by": "SCHOLAR", "note": "The texts put this on the citadel of the Trojans. That the citadel is the mound of Hisarlik is an identification: Rose (2004) says the site had been taken for the place of the Trojan War by the seventh century BC; Strabo denied that the Ilium of his day was Homer's city."}
CAMP = {"by": "SCHOLAR", "note": "The texts say that the Greeks sailed in from Tenedos, and none says where they came ashore. They are drawn landing where the reading followed in the briefing puts the camp: Strabo's Naval Station near Sigeium, twenty stadia from Ilium, which a University of Delaware report on Kraft's work (2003) says he appears to have reckoned correctly. The coast drawn is today's: Kraft and colleagues (2001) put a bay where the plain north of Hisarlik now lies."}

places = {
    "ilios": {"lat": 39.957362, "lon": 26.238011, "label": "Ilios", "from": "gazetteer.md"},
    "trojans": {"lat": 39.9569, "lon": 26.2371, "label": "Ilios", "from": "gazetteer.md, offset so two forces do not stand on one point"},
    "horse": {"lat": 39.9578, "lon": 26.2389, "label": "The horse", "from": "gazetteer.md, offset on the citadel"},
    "aeneas": {"lat": 39.9555, "lon": 26.2405, "label": "Ilios", "from": "gazetteer.md, offset: a track point"},
    "ida": {"lat": 39.704414, "lon": 26.829193, "label": "Mount Ida", "from": "gazetteer.md"},
    "tenedos": {"lat": 39.820585, "lon": 26.035321, "label": "Tenedos", "from": "gazetteer.md"},
    "off_tenedos": {"lat": 39.850, "lon": 26.100, "label": "Off Tenedos", "from": "open water between the island and the mainland; the point is this project's"},
    "sea_w": {"lat": 39.950, "lon": 26.095, "label": "At sea", "from": "a track point on open water"},
    "sea_n": {"lat": 40.022, "lon": 26.150, "label": "At sea", "from": "a track point on open water"},
    "strand": {"lat": 40.021, "lon": 26.208, "label": "The strand of the Hellespont", "from": "open water off today's shore north of the camp circle; a track point"},
    "camp": {"lat": 39.97812, "lon": 26.195977, "label": "The burnt camp", "from": "gazetteer.md (Kumtepe; the reading followed)"},
    "tomb": {"lat": 40.007837, "lon": 26.198955, "label": "Tomb of Achilles (by Sigeum?)", "from": "gazetteer.md"},
    "before_ilios": {"lat": 39.9590, "lon": 26.2345, "label": "Before Ilios", "from": "a track point"},
    "f_shore": {"lat": 39.968, "lon": 26.215, "label": "Ilios and the shore", "from": "frame centre"},
    "f_sea": {"lat": 39.915, "lon": 26.140, "label": "Ilios and Tenedos", "from": "frame centre"},
}

forces = [
    {"forceId": "trojans", "label": "The Trojans", "allegiance": "FRIENDLY", "kind": "PEOPLE", "position": "@trojans", "featureId": "site_ilios", "claims": ["c009", "c354", "c295"], "inference": ILIOS},
    {"forceId": "aeneas", "label": "The followers of Aeneas", "allegiance": "FRIENDLY", "kind": "PEOPLE", "claims": ["c010", "c120"]},
    {"forceId": "fleet", "label": "The Greek fleet", "allegiance": "ENEMY", "kind": "WARSHIP", "position": "@off_tenedos", "claims": ["c178", "c180"]},
    {"forceId": "horse_men", "label": "The men in the horse", "allegiance": "ENEMY", "kind": "INFANTRY", "claims": ["c193", "c216"]},
    {"forceId": "greeks", "label": "The Greeks from the ships", "allegiance": "ENEMY", "kind": "INFANTRY", "claims": ["c218", "c301", "c331", "c328"], "inference": CAMP},
]

scenes = [
    {"title": "The horse stands", "when": "The day the Greek camp was found deserted", "light": "DAY",
     "frame": {"center": "@f_shore", "spanKm": 9},
     "shots": [
        shot("The third counsel is the one brought to pass. The horse stands on the citadel, a great offering to the gods.",
             ["c215", "c009"],
             [{"kind": "NOTE", "at": "@horse", "text": "The horse"}, {"kind": "HOLD", "force": "trojans"}],
             caveat="The Odyssey (8.509-513, Murray), which gives fate as the reason. None of the texts followed says that Priam chose: in the Odyssey the people can form no resolve, in Proclus's summary of the Sack of Ilium the third opinion prevails, and in Apollodorus most are for sparing the horse. That the citadel is the mound of Hisarlik is an identification, old and disputed."),
        shot("Inside it sit the best of the Argives. Odysseus has command of its door.",
             ["c193", "c194", "c196", "c197", "c200", "c202"],
             [{"kind": "ENTER", "force": "horse_men", "to": "@horse"}],
             caveat="The Odyssey (11.523-525 and 4.271-288, Murray), which gives no number and names Menelaus, Diomedes, Odysseus and Anticlus. The later tellings count differently: Apollodorus says fifty, and reports three thousand from the Little Iliad; Stesichorus, as Eustathius reports, a hundred, and others twelve; Virgil names nine and Quintus of Smyrna thirty.",
             frame={"center": "@ilios", "spanKm": 2.4},
             advice={"advisorRole": "INTEL", "nodeId": "intel_cassandra", "said": "I keep saying that there are enemies within, and I am not believed.", "verdict": "BORNE_OUT"}),
        shot("The fleet has gone no further than Tenedos. It lies off the island and waits for night.",
             ["c178", "c180", "c181", "c043"],
             [{"kind": "HOLD", "force": "fleet"}, {"kind": "NOTE", "at": "@tenedos", "text": "Tenedos"}],
             caveat="Proclus's summary of the Little Iliad sends the main body to Tenedos; that it puts to sea by night and lies to off the island is Apollodorus; Virgil hides it on the island's barren shore. Dictys of Crete tells it otherwise: his Greeks sail only to Sigeum and wait there. Where off the island the ships lay is in no text, and the point is this project's.",
             frame={"center": "@f_sea", "spanKm": 30},
             advice={"advisorRole": "OPS", "nodeId": "ops_shore", "said": "We thought the Greeks gone before the wind, bound for Mycenae.", "verdict": "WRONG"}),
     ]},
    {"title": "The feast", "when": "That day, and on into the night", "light": "DUSK",
     "frame": {"center": "@ilios", "spanKm": 3},
     "shots": [
        shot("The Trojans turn to feasting, believing the war at an end.",
             ["c009", "c007"],
             [{"kind": "HOLD", "force": "trojans"}, {"kind": "NOTE", "at": "@trojans", "text": "The feast"}],
             caveat="Proclus's summaries of the Sack of Ilium and of the Little Iliad (Evelyn-White). In the Little Iliad's summary the Trojans pull down part of their own wall to take the horse in."),
        shot("As they feast, two serpents appear. They destroy Laocoon and one of his two sons.",
             ["c010", "c221", "c016", "c017", "c023"],
             [{"kind": "FALL", "name": "Laocoon the seer", "fate": "KILLED", "at": "@horse"}],
             caveat="Proclus's summary of the Sack of Ilium, which Frazer calls the oldest authority. In Apollodorus the serpents come after the decision too, a sign from Apollo, and devour the sons and not the father. Virgil brings them from Tenedos before the horse is moved, to kill both sons and Laocoon. In Quintus of Smyrna they kill the two sons and spare him.",
             advice={"advisorRole": "WEATHER", "nodeId": "weather_laocoon", "said": "Men of Troy, do not trust the horse.", "verdict": "UNHEEDED"}),
        shot("The followers of Aeneas take it for a portent. They withdraw to Ida before the city is taken.",
             ["c010", "c120"],
             [{"kind": "ENTER", "force": "aeneas", "outOf": "trojans", "to": "@aeneas", "end": 0.35}, {"kind": "LEAVE", "force": "aeneas", "to": "@ida", "start": 0.35}],
             caveat="Proclus's summary of the Sack of Ilium. Ida is a range, and no text says where on it they went: they are drawn leaving towards the peak the modern map names Ida."),
     ]},
    {"title": "The fire-signal", "when": "That night", "light": "NIGHT",
     "frame": {"center": "@f_sea", "spanKm": 30},
     "shots": [
        shot("In the night Sinon, who got into the city by pretence, raises the fire-signal to the Achaeans.",
             ["c218", "c095", "c098", "c205", "c011", "c294", "c335"],
             [{"kind": "BURN", "at": "@tomb"}, {"kind": "NOTE", "at": "@tomb", "text": "Sinon's beacon (Apollodorus)"}],
             caveat="Proclus's summary of the Sack of Ilium, which gives the signal no place. The only text used here that does is Apollodorus: Sinon kindles the beacon on the grave of Achilles, and it is drawn there. A line of the Little Iliad, quoted by a scholiast, sets it at midnight with the clear moon rising. Where the grave stood is a reading: Strabo says a monument of Achilles stood near Sigeium, and Burgess reports that the larger of the mounds long shown there, it seems, cannot be dated before the sixth century BC."),
        shot("The Greeks sail in from Tenedos.",
             ["c218", "c205", "c301", "c331", "c328", "c317"],
             [{"kind": "MOVE", "force": "fleet", "to": "@strand", "via": ["@sea_w", "@sea_n"]}, {"kind": "BURN", "at": "@tomb"}],
             caveat="Proclus's summary of the Sack of Ilium; Apollodorus has them come by sea when night falls. No text says where they came ashore. The ships are drawn making for the strand of the Hellespont by the camp of the reading followed, on today's coast: Kraft and colleagues (2001) put the shore within about a kilometre of Troy at the date they give the Iliad, where Leaf (1912) held that the coast had not materially changed."),
     ]},
    {"title": "The sack", "when": "That night", "light": "NIGHT",
     "frame": {"center": "@ilios", "spanKm": 2.6},
     "shots": [
        shot("The men in the horse come out and fall upon their enemies. The Greeks from the ships storm the city.",
             ["c218", "c216"],
             [{"kind": "ENTER", "force": "greeks", "outOf": "fleet", "to": "@camp", "end": 0.25}, {"kind": "MOVE", "force": "greeks", "to": "@before_ilios", "pace": "CHARGE", "start": 0.25}, {"kind": "CLASH", "forces": ["horse_men", "trojans"], "start": 0.2}],
             caveat="Proclus's summary of the Sack of Ilium; the Odyssey (8.514-520) says the Achaeans poured out of the horse and sacked the city. How they came from the shore to the walls is not told, and the track is a reconstruction over ground that Kraft and colleagues (2001) hold was partly water.",
             frame={"center": "@f_shore", "spanKm": 9}),
        shot("Neoptolemus kills Priam, who has fled to the altar of Zeus Herceius.",
             ["c219"],
             [{"kind": "FALL", "name": "King Priam", "fate": "KILLED", "at": "@ilios"}, {"kind": "CLASH", "forces": ["greeks", "trojans"]}],
             caveat="Proclus's summary of the Sack of Ilium (Evelyn-White)."),
        shot("Odysseus goes with Menelaus to the house of Deiphobus. Menelaus kills him, and takes Helen to the ships.",
             ["c216", "c219"],
             [{"kind": "FALL", "name": "Deiphobus", "fate": "KILLED", "at": "@aeneas"}, {"kind": "LOSS", "force": "trojans", "severity": "HEAVY"}],
             caveat="The house of Deiphobus is the Odyssey's (8.517-520), where Odysseus fights his hardest fight there; the killing and Helen are Proclus's summary of the Sack of Ilium."),
        shot("Ajax the son of Ileus drags Cassandra away by force, and tears away with her the image of Athena.",
             ["c219"],
             [{"kind": "FALL", "name": "Cassandra", "fate": "CAPTURED", "at": "@horse"}, {"kind": "CLASH", "forces": ["horse_men", "trojans"]}],
             caveat="Proclus's summary of the Sack of Ilium (Evelyn-White)."),
        shot("The Greeks burn the city.",
             ["c220"],
             [{"kind": "BURN", "at": "@ilios"}, {"kind": "BURN", "at": "@trojans"}, {"kind": "LOSS", "force": "trojans", "severity": "RUINOUS"}],
             caveat="Proclus's summary of the Sack of Ilium, which goes on to the sacrifice of Polyxena at the tomb of Achilles, the murder of Astyanax and the division of the spoils."),
        shot("So the poets tell it. At Hisarlik the excavators found a settlement destroyed by attack about twelve hundred BC, and nothing to say who the attackers were.",
             ["c359", "c363", "c358", "c393"],
             [{"kind": "BURN", "at": "@ilios"}, {"kind": "NOTE", "at": "@ilios", "text": "Hisarlik: destroyed by attack, c. 1200 BC (Rose)"}],
             caveat="Rose (2004) dates the destruction of the seventh settlement about 1200 BC; Korfmann (2004) puts it around 1180 BC and reads it as probably a war the city lost, which he says is not thereby the Trojan War. Rose says the destruction level does not give the identity of the attackers, and that there is no evidence that a hollow horse played any part in an attack on Troy.",
             inferred=[(1, "SCHOLAR")]),
     ]},
]

replay = {
    "title": "The horse within the walls",
    "otherwise": {"text": "The story tells another order. In the Odyssey the counsel brought to pass is the third: to let the horse stand, a great offering to the gods. The reason the poem gives is fate, for the Trojans were to perish once their city enclosed the horse.", "claims": ["c215"]},
    "forces": forces,
    "scenes": scenes,
    "result": {"text": "In the story Troy is sacked and burnt, Priam is killed at the altar, and Cassandra is dragged away.", "claims": ["c219", "c220"]},
}

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "replay.json")
json.dump({"briefingId": "troy_horse_1184bc__trojan", "places": places, "replay": replay}, open(out, "w"), indent=2, ensure_ascii=False)
n = sum(len(s["shots"]) for s in scenes)
w = sum(len(sh["text"].split()) for s in scenes for sh in s["shots"])
print(f"{n} shots, {w} spoken words")
