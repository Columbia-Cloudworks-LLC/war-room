# Free online sources

Everything cited must be free to read online without buying anything. Logins for free accounts are a last resort: avoid them, because readers can't follow the link either.

## Not allowed

- Paywalled journals, JSTOR articles without open access, newspapers behind paywalls, Fold3, Ancestry.
- archive.org items marked **"Borrow"** (controlled lending). Items you can read in full without borrowing are fine.
- Google Books snippet or preview pages: the preview can vanish and the quote can't be checked.
- AI-generated sites, content farms, and sites that cite nothing.
- **Wikipedia, as a citation.** Use it to find sources: read its references and cite the underlying document if it's free online. Wikipedia changes, and the player should see the real source.

## Kinds (`Source.kind`)

| kind | what counts |
|---|---|
| PRIMARY | Contemporary documents: dispatches, war diaries, orders, letters, after-action reports, Official Records; ancient and medieval narrative authors (Polybius, Livy, the Anglo-Saxon Chronicle) in a published translation |
| OFFICIAL_HISTORY | Government-commissioned histories: US Army "Green Books", Stacey, the British History of the Second World War, Bean (AWM), the NZ Official History |
| ACADEMIC | Peer-reviewed or university-press work that's free online (open-access journals, institutional repositories, scholars.wlu.ca, Canadian Military History, Parameters) |
| INSTITUTIONAL | Museums, archives, national park and heritage services, naval history commands (NPS, NHHC, IWM history pages, English Heritage, Bayeux Museum) |
| SECONDARY | Reputable secondary sites that cite their sources (Livius.org, napoleon-series.org, dday-overlord.com, American Battlefield Trust). Fine for LOW claims; a HIGH claim needs two of these from different publishers |

## Where to look, by era

**Ancient (to ~500 CE)**
- Perseus Digital Library (perseus.tufts.edu): Greek and Latin texts with English translations.
- LacusCurtius (penelope.uchicago.edu/Thayer): Loeb translations of Polybius, Livy, Plutarch, Appian, Cassius Dio.
- Livius.org: commentary and source excerpts (SECONDARY).
- ToposText (topostext.org): ancient texts linked to places, with coordinates.
- Project Gutenberg: older translations (e.g. Shuckburgh's Polybius).
- Pleiades (pleiades.stoa.org): ancient place coordinates (INSTITUTIONAL).

**Earliest battles (Bronze Age and before; the speculative tier)**
- Egypt: Breasted's *Ancient Records of Egypt* (1906, archive.org `ancientrecordsof02brea`; quote the `_djvu.txt`, where square-bracketed words are his restorations and the Fordham sourcebook copy drops the brackets); Nelson's *The Battle of Megiddo* (1913, `battleofmegiddo00nelsrich`) for the ground; Petrie, Maspero and Breasted's *History* for rival readings; open articles in the Journal of Ancient Egyptian Interconnections and Ägypten und Levante (austriaca.at). NOT open: Hornung, Krauss and Warburton's *Ancient Egyptian Chronology* (Brill), Redford's *Wars in Syria and Palestine* (a user-uploaded scan on archive.org is not a free source), Spalinger, Goedicke, Faulkner (JEA). Refuse scripts: escholarship.org (the UCLA Encyclopedia of Egyptology), the Theban Mapping Project, the Met's search API (object lookups by id work), Nederhof's text corpus at St Andrews (502 for a whole run, so the Gebel Barkal stela could not be read).
- Sumer: the inscriptions on CDLI (cdli.earth; the pages interleave transliteration and translation, so a quote is one translation line; the translations are revised from time to time); Cooper's *Reconstructing History from Ancient Inscriptions* (1983) as a free PDF on undena.com; Kramer's *The Sumerians* and SAOC 71 (Hritz 2021) as free ISAC PDFs; Sallaberger and Schrakamp (ARCANE III, on the LMU site); Schrakamp's Marburg dissertation; Bartash in the Cuneiform Digital Library Bulletin; King (1910) and Barton (1929) on archive.org; the Louvre's collection records (French). NOT usable: oracc.museum.upenn.edu fails TLS from this machine's scripts (so ETCSRI and RIME are read only through CDLI); third-party copies of toll-access articles on hobby sites; Winter's and Steinkeller's articles.
- Prehistoric Europe (Tollense): the excavators' open-access papers (Antiquity on Cambridge Core, whose figure files the fetch script can download; DEUQUA Special Publications; Sidestone Press open volumes; the Frankfurt OPUS repository; university field-school reports, one of which serves a PDF as `binary/octet-stream`, which `check:sources` now recognises by its header). Behind bot walls: science.org, Springer, the Heidelberg journals (Anubis), GEPRIS. A newspaper's paraphrase of an excavator is one SECONDARY publisher: find the excavator's own open chapter.
- Coordinates here are scholars' identifications of ancient places with modern mounds and villages: take the modern point from OpenStreetMap and treat the identification as a reading with its own claim (who makes it, how firmly), never as a gazetteer fact.

**Medieval (~500–1500)**
- Fordham Internet Medieval Sourcebook (sourcebooks.fordham.edu).
- Avalon Project (avalon.law.yale.edu), Project Gutenberg, archive.org public-domain editions: chronicles in translation (Anglo-Saxon Chronicle, William of Poitiers, Froissart).
- British History Online (free sections), Gallica (gallica.bnf.fr) for French sources.
- Bayeux Museum (bayeuxmuseum.com) for the Tapestry, scene by scene.

**Early modern and Napoleonic (~1500–1850)**
- archive.org public-domain books: Siborne's *Waterloo Letters*, Gurwood's *Wellington's Dispatches*, the *Correspondance de Napoléon*.
- napoleon-series.org (SECONDARY, often transcribes primaries).
- Gallica, the Hathi Trust full-view (public-domain items only), Project Gutenberg.

**American Civil War**
- *Official Records* (OR): Cornell's Making of America (collections.library.cornell.edu/moa_new/waro.html) and ehistory.osu.edu (PRIMARY).
- National Park Service (nps.gov) battlefield histories (INSTITUTIONAL).
- American Battlefield Trust (battlefields.org) (SECONDARY; good maps).
- Library of Congress (loc.gov) maps and papers.

**Victorian colonial wars (Anglo-Zulu War, 1879)**
- Reports as first printed: the London Gazette (thegazette.co.uk; fetch a page as `/data.pdf`, the HTML page has no text; Open Government Licence), Parliamentary Papers on archive.org (item `india.history.resource.106724` prints Chard's and Spalding's reports and the garrison return), and departmental reports (Surgeon Reynolds's own account is Appendix V of the Army Medical Department Report for 1878, archive.org `reportarmymedic00unkngoog`).
- The War Office *Narrative of the Field Operations* (1881, archive.org `zuluwar1879`) is OFFICIAL_HISTORY; period narratives (Colenso and Durnford, Norris-Newman, Ashe and Wyatt-Edgell, Paton's *Historical Records of the 24th*) are classed ACADEMIC by the standing convention, with Colenso attributed as partisan.
- Zulu testimony survives almost only as taken down by Europeans afterwards (a deserter's statement in The Times of 22 March 1879 as Colenso reprints it; Mehlokazulu in Norris-Newman; Cetshwayo through Poole in Macmillan's Magazine, February 1880; Mitford 1883): every claim says who recorded it and when, and a statement about one occasion (Khambula) is never applied to another.
- Free named historians: Laband's *Historical Dictionary of the Zulu Wars* (a scan on sahistory.org.za) and his article in *Scientia Militaria* 28(1); Knight and others in the Anglo Zulu War Historical Society Journal (anglozuluwar.com PDFs); the South African Military History Journal (samilitaryhistory.org).

**First World War**
- The German official history (Reichsarchiv, *Der Weltkrieg 1914 bis 1918*, 14 volumes) is free in full text from the Oberösterreichische Landesbibliothek: list the volumes at `https://digi.landesbibliothek.at/viewer/toc/AC01858814/` and fetch a whole volume as plain text from `https://digi.landesbibliothek.at/viewer/api/v1/records/<record>/plaintext/` (Band 10, the operations of 1916, is record `AC01859962`; check each record's title page, the list's labels are off by one). It checks by machine. It is raw OCR of Fraktur: quote it exactly as the text has it, one line per quote, and keep a local copy for scouts and verifiers to grep (`research/verdun_1916__common/texts/`). It prints contemporary orders, notes and diary entries, which are AT_THE_TIME; its own judgments are hindsight and are worded "the Reichsarchiv (1936) judges". Verifiers reading its context caught reversed glosses, miscounts ("zweimal wiederholt" is three attempts) and dates moved from an order to its answer: tell them to read fifteen lines either side.
- Official histories: AWM (awm.gov.au, Bean's volumes as free PDFs), Canadian Nicholson (canada.ca), NZETC (nzetc.victoria.ac.nz).
- archive.org public-domain British Official History volumes.
- Unit war diaries where digitised for free (e.g. Library and Archives Canada).

**Second World War**
- HyperWar (ibiblio.org/hyperwar): US, British, Canadian, Australian and NZ official histories as HTML. Easiest to quote-check.
- US Army Center of Military History (history.army.mil): Green Books as PDFs. The site refuses automated fetches, so prefer the HyperWar HTML copy of the same text where one exists; otherwise claims resting on it need verifier votes.
- Naval History and Heritage Command (history.navy.mil) for action reports.
- Canadian official histories (canada.ca; Stacey's *Victory Campaign*).
- Combined Fleet (combinedfleet.com) for Japanese naval movements (SECONDARY, well-sourced).
- Open-access journals: *Canadian Military History* (scholars.wlu.ca/cmh), *Parameters*, *Naval War College Review* (digital-commons.usnwc.edu).

**Later conflicts**
- US Army CMH, the Marine Corps History Division, and national archives' declassified, digitised documents.

## Access notes (what past runs hit)

Sites that refuse scripts are still citable if a person can open them, but their claims need verifier votes, and nobody works around the block (no browser user agent, no web.archive.org copy of a bot-walled page: that was tried for Trove and rightly refused).

- **Refuse automated fetches:** history.army.mil (403; use the HyperWar or archive.org copy), usmcu.edu, history.navy.mil (TLS failure; NHHC biographies are mirrored on HyperWar's "US People" pages), usni.org, the Naval War College Review, the UK National Archives, Trove (Anubis bot check for every client, so 1932 Australian newspapers cannot be machine-checked), Pleiades (the same; take plotted coordinates from OpenStreetMap and keep the Pleiades id as a note), adb.anu.edu.au and vwma.org.au (script-rendered or 403), Library of Congress item pages (cite `https://www.loc.gov/item/<id>/?fo=json`), the Met's HTML pages (its open-access API JSON is checkable). Node's fetch alone fails on encyclopediavirginia.org and npshistory.com.
- **archive.org books:** cite the full-text `_djvu.txt` download URL, not the details page, or every quote shows MISSING. OCR spellings ("Fiihrer", "Haider") are the scan's: quote them as they stand. Some scans are too corrupt for the passage you need; find another copy.
- **PDFs too slow or awkward for the checker** (the CARL copy of Halder's journal at cgsc.contentdm.oclc.org, a NIDS PDF, Bundesarchiv pages): extract the text once with `node_modules/unpdf` and hand verifiers the text file; the claims then rest on votes.
- **Ancient texts:** Perseus rate-limits (429) and its chapter URLs vary; prefer a one-page translation (Roberts's Livy 22 at yorku.ca/pswarney/Texts/livy-22.htm). LacusCurtius pages carry soft hyphens that break exact matches: quote between them. Project Gutenberg has been down for whole runs; archive.org full text is the fallback.
- **Anglo-Zulu War:** rorkesdriftvc.com (503 to every script; it alone carries Chard's 1880 account, Hook, Hitch and Dunne in full), Medium, rct.uk, npg.org.uk and britannica.com (403), maps.nls.uk (405), the UK National Archives image server (403), Gallica (403; use the Commons mirror); the Library of Congress answered 429 for a whole run. A passage found only in an auction-house lot note failed three votes until the primary printing was found: send a restoration scout after the first printing before giving up. No period map of the Natal border predating January 1879 was found online at battlefield scale.
- **One secondary publisher is not enough for a HIGH claim.** combinedfleet.com stands alone for Japanese naval timings, and every timed order resting on it alone was cut. Japanese staff below army and fleet level have no free biographies. Halder's August–September 1939 notebook is Appendix I of *Documents on German Foreign Policy* D vol. VII (archive.org full view); the Avalon Project and nuremberg.law.harvard.edu (`?mode=text`) check by machine.
- **Eastern Front 1942-43, free and in the original:** the OKW war diary (Greiner/Schramm) as scanned PDFs on znaci.org (`7_2_1.pdf`, `7_2_2.pdf`, `7_3_1.pdf`; the scan leaves marks at line breaks, which `check:sources` now compares past); Halder's diary volume VII and Soviet memoirs (Zhukov, Vasilevsky, Yeremenko, Chuikov, Rokossovsky, Voronov) and Doerr and Adam in Russian on militera.lib.ru; Stavka ciphers on stalingrad1942-1943.ru; Ziemke's two U.S. Army volumes on HyperWar (use these, not the archive.org OCR, which is garbled in places). A participant's memoir is PRIMARY only as his own testimony ("Yeremenko writes"), and a scout's translation of a Russian or German document is checked against the original before authoring (one cipher was read backwards). The local gazetteer matches Cyrillic names and their transliterations.
- **Verdun 1916, free and in the original:** Pétain's *Verdun* (archive.org `verdun00henr`), Madelin (`verdun00made`), Pierrefeu's *G.Q.G. Secteur 1*, Falkenhayn (`generalheadquart00falk`), the Crown Prince (`mywarexperiences00wilh`) and Edmonds's 1916 volume as `_djvu.txt`; Mangin (*Comment finit la guerre*), Giraud on Castelnau, Bidou and Heuzé (*La Voie sacrée*) as Revue des Deux Mondes transcriptions on fr.wikisource.org (clean text, checks by machine; a Wikisource page of a published text is citable, the publisher is the review); regimental histories as text PDFs on argonnaute.parisnanterre.fr. NOT reachable: the French official history (AFGG tome IV and annexes: Gallica 403, and every host under defense.gouv.fr fails DNS or times out from this machine's scripts), Joffre's, Langle de Cary's and Poincaré's memoirs (borrow-only), Cairn (403), 1914-1918-online (bot wall), the daily communiqués for February 1916. Horne, Jankowski, Doughty and Foley are not free, so counterfactual outcomes say "unknowable". No French battlefield-scale map predating February 1916 was found under usable terms; a German commercial sheet after the French 1:80,000 was used, by the owner's decision.
- **Late Roman Republic (the Rubicon and the abandonment of Rome, 49 BC), free and checkable by machine:** LacusCurtius carries everything in Loeb translations (Caesar's Civil War at `.../Caesar/Civil_Wars/1A*.html`, Hirtius, Plutarch, Suetonius, Appian, Dio, Velleius, Strabo; Platner and Ashby for the buildings of Rome); Cicero's letters in Shuckburgh's translation read cleanly at `pages.pomona.edu/~cmc24747/sources/cic_web/` (`cic_att_7.htm`, `cic_fam_16.htm`, with Pompey's own letters in `cic_att_8.htm`), where Perseus answers 403 after a dozen quick requests; Smith's Dictionary entries at `cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/<Letter>.<entry>`; the 1911 Britannica on Wikisource; Holmes (`romanrepublicfou0[1-3]holm`), Heitland (`romanrepubli03heituoft`), Long (`declineofromanre05longuoft`) and Mommsen as `_djvu.txt`. Holmes's chronology table is garbled in the text layer and his margin dates are interleaved with the narrative: quote only clean running text. Behind bot walls: the Digital Prosopography of the Roman Republic (so most senators have no birth year: infer an age from a dated office and the minimum age, as at Cannae), Pleiades, ToposText's place pages (coordinates load by script). The letter dates are the translator's headings, and the ancient narratives give almost no days: "10 January" and "17 January" are modern reckonings and must be attributed. A translation can differ from the Latin on a number (the Loeb Hirtius gives Trebonius and Fabius three legions each where the Latin reads four): check the original for any figure a sentence states. Museum and archive agents reach for Wikipedia articles to describe a place or object: tell them at the start that it is never evidence.
- **Not free in their own words** (do not plan a counterfactual around them): Glantz's books, Stahel, van Creveld, most of Overy. Where no free historian assesses an option, its outcome says "unknowable".
- **Quotes that fail though present** straddle a page break or page marker ("--3--"), a footnote mark, a degree sign or trailing punctuation: quote the words on one side of it.
- **Nineteenth-century narrative historians** (Siborne, Houssaye, Ropes, Chesney) were classed ACADEMIC in the Waterloo dossiers pending the owner's say; class new ones the same way and flag it in the report.

## Coordinates

Use a sourced coordinate where one exists (Pleiades, ToposText, NPS, an official-history map with a grid). Otherwise take a modern gazetteer coordinate (GeoNames, OpenStreetMap Nominatim) for the place the historical source names. Record it on the claim (`coordinates`), with the gazetteer and its id in `research/<id>/gazetteer.md`; the historical source is the citation. Nominatim allows light use with an honest User-Agent (about one request a second); never disguise the client. An exact position for a unit needs a source that names its location (village, crossroads, hill); you can then geocode that place. Never estimate a unit's position from vague text ("near the river") beyond what the text says: give it a ZONE with an honest radius instead.

Several scouts calling Nominatim at once are rate-limited within minutes. Do the lookups once, centrally: `npm run -s gaz -- build <THEATER_ID> --theater <THEATER_ID>` and then `gaz find` (offline, and it prints each hit's OSM type); only a place it lacks goes to Nominatim, through `npm run -s fetch`. The theater's basemap file already carries coordinates and OSM ids for its printed places.
