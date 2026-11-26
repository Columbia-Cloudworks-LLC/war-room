# Fact-check: troy_horse_1184bc__trojan (20 November 2026)

Independent audit against `dossier.json`, by the Troy fact-check brief (a delta on the early-history one).
Every transcript sentence, summary, title, crosshair label, feature, inference note, paper line, caption,
gesture note, gate item, ground-truth pair, correction, the editorial note, portraits and emblem were
matched to claims and their quotes. About 230 statements: 205 OK, 14 OVERSTATED or blended, 3 LEAK,
8 negatives reworded, 0 left unsupported. No new mark was added and none removed.

## Changes (all in spec.py, staging.json, exhibits.json, portraits.json, gazetteer.md, dossier.json)

| Where | Before | After | Reason |
|---|---|---|---|
| Antenor, inference note | "Quintus of Smyrna has his house standing on the night of the sack" (basis c234) | clause and basis removed; the Iliad's embassy (c170) named instead | LEAK: the note is shown before the gate and told the outcome |
| Laocoon portrait, identification | "the group it comes from shows his death" | "cut out of a larger group" | LEAK: the identification is the portrait's tooltip before the gate |
| log_city s7, beat note | Helenus "has left Troy and lives on Ida"; "Helenus, on Ida" | "left Troy to live on Ida"; "Helenus left for Ida" | The text (c129) says he left and abode there; the same passage (c153) has him already taken. Present tense went beyond it |
| log_city s10, summary, ground truth 5 | "The Palladium that fell from heaven" | "The Palladium itself" (c157 dropped) | Two versions blended: fallen from heaven is Apollodorus's, where it is really stolen; the hidden original is Arctinus's |
| log_city summary | "Hector, Paris and the allied champions are dead" | Hector, Paris and Eurypylus | Summary stronger than the transcript |
| ops_shore s4, summary | "Then shepherds haled to you…" | "There on the shore shepherds haled to you…"; "brought in on the shore … said" (c019 added) | Makes plain the tale was heard earlier on the shore, the horse being on the citadel now |
| ops_shore s9 | "But if our hands bring it into the city, Asia will carry war…" | "But if our hands brought it into the city, he said, Asia would carry war…" | Wrong mouth (read as Thymoetes's own) and a future condition already met in the Odyssey's order |
| ops_shore s10, beat note | "fetch new forces" | "fetch forces" | "new" is not in the quote (c105) |
| ops_shore s8, paper doc_sinon_tale line 5 | rested on c106 (text only) and c237 (HINDSIGHT) | new claim c470 (AT_THE_TIME, LOW, split from c237 evidence 0, quote FOUND on the PRIMARY page) | The line stays: it is what Sinon tells the Trojans, as Calchas's word (all three c237 verifiers note this) |
| intel_cassandra s7 | "as you came home with Hector" | "as you brought Hector home on the bier" (new LOW claim c471, quote checked on the page) | The dossier quote did not carry Hector |
| weather_laocoon s10 | "There the women of Troy prayed" | "There we have prayed" | c158 says "the Trojans"; the women are in c159, unverified |
| Thymoetes note | "His one counsel is Virgil's"; "No text has him report" | "The counsel he gives is Virgil's, … on the shore, before the horse is moved"; "None of the texts used here" | Unsourced universal negatives |
| zone_camp | centre on OSM "Sigeion", 3 km, 5.9 km from Hisarlik | centre on OSM way/217554471 "Kumtepe" (39.97812, 26.195977), 2 km; note says 4.3 km from Hisarlik, 1.7 from Sigeion, and that the point is the project's step | Agrees with the twenty stadia and four kilometres the note cites, and with the landing briefing. route_horse and the ops_shore crosshair follow; gazetteer.md updated |
| zone_fleet label | "The fleet: gone for Mycenae?" | "The fleet: thought bound for Mycenae" | The skin adds its own "?" |
| Feature and gate notes | "No text gives/says/tells…" (six places) | "None of the texts used here…" | Negatives with no claim |
| cast_down outcome | "The one voice that says what harming the horse would bring is the captive's" | "The captive is one voice…" | Contradicted by Virgil's Aeneas in the cleave outcome (c236) |
| historicalOutcome | Cycle events in the flat past ("Neoptolemus killed Priam") | present tense under "In them…"; "The reason the Odyssey gives is fate" | Legend not stated as history |
| ground truth 1, 4; zone_fleet correction | "The fleet had gone no further…", "Sinon was…" | "In the story…" | Same |
| ground truth 7 | Rose "puts it down to an earthquake" | "says it seems to have been caused by a major earthquake" | Hedge in c355 dropped |
| zone_camp correction | "The shore has moved as well" | "Where the shore ran is a reading too" | Stated flat against Leaf (c317) |
| gt_besik note | "a force attacking Troy" | "…from the south" | Rutter's qualifier (c337) |
| Editorial note (478 words) | "about 744 BC"; "conjectural"; details from "Hyginus and Quintus" | "probably about 744 BC"; "usually conjectural"; Aeschylus and Tryphiodorus added; the camp circle's centre listed as the project's; portraits said to be artists' imaginings and the emblem a later coin, not a flag | Hedges in c409 and c432; missing disclosures |
| Emblem name | "Athena Ilias, the city's goddess, on the reverse" | "Athena Ilias on the reverse" | The coin record does not say it; c158 is the Iliad's Troy, not the later city |
| troy_vi_east_gate caption | catalogue words only | + "shown for the excavated ground, not as the gate of the poems" | It sits on "The gates were opened" |

## Found sound
- Earliest wins: horse on the citadel (c001), the Odyssey's three counsels as the gate (c002), serpents, Tenedos, the men inside, the beacon and Helen kept to the debrief. No Trojan looks to Tenedos.
- Sinon's tale: told in the past as heard on the shore; the editorial note says the tale, Thymoetes's counsel and Laocoon's words are Virgil's, "set on the shore some seven centuries after Homer and reported here in council".
- Paper lines are verbatim from dossier quotes, "beseiged" included (the page's spelling, and the caption says so).
- Portraits and the four archival images opened; crops show the named figure; licences as recorded.
- check:sources: every usable claim found or verified. validate:corpus passes for this briefing; typecheck clean.

## Left as is, for the owner to know
- Laocoon's "an engine of war against our walls" is Virgil's line for a horse still outside; here it is spoken with the horse inside. Kept, since the note says where Virgil sets it.
- "His story won belief" (Virgil) stands beside Laocoon holding Sinon a knave (Quintus): compatible, not identical.
- ops_shore is 184 words, 4 over the guide.

## Restorable by verification
- c159 (the Trojan women's prayer, and Athena denying it): would restore "the women of Troy".
- c234 is usable but hindsight; nothing to restore before the gate.

## Not done
- `make:places` not re-run (skin files are out of scope); the camp crosshair moved.
- Manifest `sides` is out of date (the emblem's name changed): `npm run make:sides`.
- The five archival exhibits no beat shows were not opened.
- Per-sentence contact sheets were not re-read after the rebuild; the gate, the debrief and the three truth shots were.
