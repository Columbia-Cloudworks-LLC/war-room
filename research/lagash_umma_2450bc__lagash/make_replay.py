"""Writes replay.json for lagash_umma_2450bc__lagash. Edit this, not replay.json; then `npm run stage -- lagash_umma_2450bc__lagash`.

Speculative tier. The only account is the victor's: the Stele of the Vultures and the later cone of
Enmetena. An unmarked sentence is what one of those texts says, in a named translation (the caveat
says which); a scholar's reading is listed in `inferred`. Nothing here is located: where the two
sides met is this project's placing inside the briefing's Gu'edena zone, and the forces say so.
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

S = "SCHOLAR"
FIELD = {"by": "PROJECT", "note": "The Gu'edena is not securely located, and no text says where in it the two sides met: Hritz (2021) calls the conflict a spatially floating set of events. The force is drawn inside the zone this project centres midway between the Girsu and Umma points. Which mound was the Umma of the time, Tell Jokha or Umm al-Aqarib, is disputed too."}

places = {
    "girsu": {"lat": 31.5636, "lon": 46.1771, "label": "Girsu", "from": "gazetteer.md (OpenStreetMap, Tello)"},
    "umma": {"lat": 31.6687, "lon": 45.8876, "label": "Umma", "from": "gazetteer.md (the mound OpenStreetMap names Umma)"},
    "field_l": {"lat": 31.6080, "lon": 46.0520, "label": "The Gu'edena (not located)", "from": "inside the briefing's zone_guedena; this project's placing"},
    "field_u": {"lat": 31.6245, "lon": 46.0130, "label": "The Gu'edena (not located)", "from": "inside the briefing's zone_guedena; this project's placing"},
    "meet_l": {"lat": 31.6148, "lon": 46.0360, "label": "The Gu'edena (not located)", "from": "the centre of the briefing's zone_guedena, offset; this project's placing"},
    "meet_u": {"lat": 31.6176, "lon": 46.0288, "label": "The Gu'edena (not located)", "from": "the centre of the briefing's zone_guedena, offset; this project's placing"},
    "centre": {"lat": 31.6162, "lon": 46.0324, "label": "The Gu'edena (not located)", "from": "the centre of the briefing's zone_guedena"},
    "note": {"lat": 31.6245, "lon": 46.0400, "label": "The Gu'edena (not located)", "from": "beside the centre of the briefing's zone_guedena, for lettering"},
    "f_all": {"lat": 31.616, "lon": 46.032, "label": "Between Girsu and Umma", "from": "frame centre"},
}

forces = [
    {"forceId": "lagash", "label": "The men of Lagash", "allegiance": "FRIENDLY", "kind": "INFANTRY", "position": "@girsu", "featureId": "site_girsu", "claims": ["c071", "c227", "c118"], "inference": FIELD},
    {"forceId": "umma", "label": "The men of Umma", "allegiance": "ENEMY", "kind": "INFANTRY", "position": "@field_u", "featureId": "zone_guedena", "claims": ["c099", "c016", "c210"], "inference": FIELD},
]

scenes = [
    {"title": "The field of Ningirsu", "when": "About 2450 BC; no day is recorded", "light": "DAY",
     "frame": {"center": "@f_all", "spanKm": 48},
     "shots": [
        shot("The men of Lagash and the men of Umma fought for the Gu'edena. Where they met is not recorded.",
             ["c159", "c210", "c099"],
             [{"kind": "MOVE", "force": "lagash", "to": "@meet_l"}, {"kind": "MOVE", "force": "umma", "to": "@meet_u", "start": 0.5}, {"kind": "NOTE", "at": "@note", "text": "The Gu'edena: not located"}],
             caveat="The Stele of the Vultures, in the translation published by the Cuneiform Digital Library, says only that the two sides fought. Hritz (2021) says few of the places in these texts are securely located. The march from Girsu and the meeting place are drawn by this project inside a zone it centres midway between the two cities."),
        shot("A man shot an arrow at Eannatum, and it pierced him.",
             ["c160", "c159", "c020"],
             [{"kind": "FIRE", "force": "umma", "target": "lagash", "weapon": "ARROWS", "end": 0.6}, {"kind": "FALL", "name": "Eannatum", "fate": "WOUNDED", "force": "lagash"}],
             caveat="The Stele. In Cooper's translation (1983) he was shot through, a word Cooper queries, and had difficulty moving, and the lines that follow are lost. In the Cuneiform Digital Library's he was penetrated by the arrow but broke it off, which its translator also queries; its English prints the name as Enanatum, his brother's, beside a Sumerian line that reads Eannatum.",
             frame={"center": "@centre", "spanKm": 6}),
        shot("Eannatum defeated Umma. He left a deluge there, the Stele says, like a destructive storm of rain.",
             ["c021", "c162", "c163"],
             [{"kind": "CLASH", "forces": ["lagash", "umma"], "end": 0.55}, {"kind": "LOSS", "force": "umma", "severity": "HEAVY"}, {"kind": "ROUT", "force": "umma", "to": "@umma", "start": 0.55}],
             caveat="The Stele, in the Cuneiform Digital Library's translation. Cooper's parallel line is partly restored in broken text, and plain only in a boulder inscription of Eannatum. Every word of it is the victor's. How the lines met is not told: the fight drawn is a reconstruction.",
             frame={"center": "@centre", "spanKm": 6}),
        shot("Twenty burial mounds were heaped up for Umma. Its corpses, the Stele says, reached the base of heaven.",
             ["c162", "c164", "c165", "c022"],
             [{"kind": "NOTE", "at": "@centre", "text": "Twenty burial mounds (place not recorded)"}, {"kind": "HOLD", "force": "lagash"}],
             caveat="The mounds are in the Stele and in Eannatum's boulder inscription. Sallaberger and Schrakamp (2015) cite the Stele as counting 3,600 corpses; Barton (1929) marks that figure with a query, and King (1910), who allowed 3,600 or 36,000, called even the smaller probably exaggerated.",
             tally=[{"label": "Burial mounds heaped for Umma", "value": "20", "allegiance": "ENEMY"}, {"label": "Umma's dead, on the Stele", "value": "3,600?", "allegiance": "ENEMY"}]),
        shot("Hands were raised against the man of Umma, and he was killed in Umma.",
             ["c165", "c201"],
             [{"kind": "FALL", "name": "The ruler of Umma", "fate": "KILLED", "at": "@umma"}, {"kind": "NOTE", "at": "@umma", "text": "Killed in Umma (the Stele)"}],
             caveat="The Stele, as Sallaberger and Schrakamp (2015) cite it. It names no ruler of Umma. They report that Cooper and Bauer suggest he was the Ush whom the later cone says tore out Mesilim's stele."),
     ]},
    {"title": "The boundary and the oath", "when": "After the battle", "light": "DAY",
     "frame": {"center": "@f_all", "spanKm": 48},
     "shots": [
        shot("Eannatum marked off the border with Umma. He left a strip of Ningirsu's land under Umma's control, and did not cross into the plain of Umma.",
             ["c021", "c025", "c175", "c024"],
             [{"kind": "NOTE", "at": "@centre", "text": "The border (not located)"}, {"kind": "RALLY", "force": "umma"}],
             caveat="The Stele has the border and the strip. The later cone of Enmetena, in Cooper's translation, adds that the border was drawn with Enakale, ruler of Umma, that the strip was 215 nindan wide, which Cooper converts to 1,290 metres, and that Eannatum did not cross into the plain of Umma. Cooper thinks the cone's account a summary conflation of Eannatum's struggles with Umma."),
        shot("He restored the stele of Mesilim, and set up steles of his own on the levee.",
             ["c026", "c025"],
             [{"kind": "MOVE", "force": "lagash", "to": "@centre"}],
             caveat="The cone of Enmetena, in the Cuneiform Digital Library's translation. Where the levee ran is not known."),
        shot("The fighting broke out again, and Umma was beaten a second time.",
             ["c172", "c197"],
             [{"kind": "MOVE", "force": "umma", "to": "@meet_u", "end": 0.5}, {"kind": "CLASH", "forces": ["lagash", "umma"], "start": 0.5, "end": 0.8}, {"kind": "ROUT", "force": "umma", "to": "@umma", "start": 0.75}],
             caveat="Cooper's reading (1983) of the order of the Stele's text: a battle, a border, fighting anew, and only then the oaths. He concludes that Eannatum fought at least two wars with Umma and calls his own results meagre and uncertain.",
             inference={"by": "SCHOLAR", "note": "Cooper's reading (1983) of the Stele's damaged sequence; the Stele does not say in so many words that there were two fights."}),
        shot("He gave the ruler of Umma the great casting-net of Enlil, and made him swear by it.",
             ["c168"],
             [{"kind": "RALLY", "force": "umma"}, {"kind": "NOTE", "at": "@umma", "text": "The oath by the net of Enlil"}],
             caveat="The Stele, in the Cuneiform Digital Library's translation."),
        shot("The oath was to work the fields of Ningirsu only as a loan at interest, never to cross the boundary, never to shift its levees and ditches, never to smash its steles.",
             ["c168", "c032"],
             [{"kind": "HOLD", "force": "umma"}],
             caveat="The Stele, in the Cuneiform Digital Library's translation and Cooper's. If the swearer crosses over, the net is to fall on Umma from the sky."),
        shot("He swore it again by Ninhursag, by Enki, by Suen, by Utu and by Ninki.",
             ["c170"],
             [{"kind": "HOLD", "force": "umma"}],
             caveat="The Stele, in the Cuneiform Digital Library's translation."),
        shot("Eannatum returned the Gu'edena to Ningirsu, and set up a stele for him there.",
             ["c173", "c035", "c070", "c024"],
             [{"kind": "NOTE", "at": "@centre", "text": "The stele of the Gu'edena"}, {"kind": "MOVE", "force": "lagash", "to": "@girsu", "pace": "WITHDRAW"}],
             caveat="The Stele of the Vultures says so of itself. Its fragments were found at Girsu, and Cooper thinks it stood there, in Ningirsu's temple."),
     ]},
    {"title": "What the oath was worth", "when": "The reigns that followed", "light": "DAY",
     "frame": {"center": "@f_all", "spanKm": 48},
     "shots": [
        shot("Two reigns later Urlumma of Umma could not repay the barley. He broke the boundary levees with water, set fire to the steles, and crossed over.",
             ["c250", "c028", "c182"],
             [{"kind": "MOVE", "force": "umma", "to": "@centre"}, {"kind": "BURN", "at": "@centre"}],
             caveat="The cone of Enmetena, in the Cuneiform Digital Library's translation: Lagash's account again. It goes on to say that Enmetena defeated Urlumma. A tablet of Urukagina's time laments that a later leader of Umma sacked Lagash.",
             advice={"advisorRole": "LOGISTICS", "nodeId": "log_field", "said": "Umma is our upstream neighbour, and whatever is done to the channels there is felt in Lagash.", "verdict": "BORNE_OUT"}),
        shot("Nearly all of this comes from Lagash. What little survives of Umma's account suggests it would be the mirror image.",
             ["c194", "c209"],
             [{"kind": "NOTE", "at": "@umma", "text": "Umma's account: almost nothing survives"}, {"kind": "HOLD", "force": "lagash"}],
             caveat="Cooper (1983); Hritz (2021) notes that the sources, over about 150 years, give the Lagash side only.",
             inferred=[(0, S), (1, S)]),
     ]},
]

write("lagash_umma_2450bc__lagash", places, {
    "title": "The Stele of the Vultures",
    "otherwise": {"text": "The Stele of the Vultures records another order. Eannatum gave battle for the Gu'edena. The reason it gives is the god's: Ningirsu had claimed the field as his own, and promised in a dream that the corpses of Umma would stretch to the horizon.", "claims": ["c159", "c248", "c101", "c100"]},
    "forces": forces,
    "scenes": scenes,
    "result": {"text": "By its own Stele, Lagash defeated Umma, heaped twenty mounds for its dead, and bound its ruler by oath to the boundary.", "claims": ["c162", "c168"]},
})
