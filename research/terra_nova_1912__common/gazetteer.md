# Gazetteer: Scott's southern journey, 1911 to 1912 (scout T7)

Columns: name as the journal gives it | dates reached (out / back) | position as printed, journal file line in `texts/scott-journals-vol1.txt` (SJ) | modern lat/lon (decimal, SCAR Composite Gazetteer NZ record via https://placenames.aq/api/place_names?name_id=eq.ID) | confidence.
Confidence: JOURNAL_FIX = latitude (and longitude) Scott or Bowers printed; MAPPED_FEATURE = modern mapped feature, id given; DERIVED = placed by me from a journal latitude on the line of march, method stated; NO_FIX = journals print no latitude. Southern latitudes are written without sign in the journal; modern decimals are negative south. Longitudes east positive. Distances are geographical miles unless Scott says otherwise. Claim text in `scouts/7-positions.json` has the quotes.

## Base and the Barrier (all journals)
- Cape Evans | base | no journal fix | -77.639358, 166.407572 (SCAR NZL 113260) | MAPPED_FEATURE
- Hut Point | left 3 Nov 1911 (SJ 13487); Discovery hut | no journal fix | -77.8462591667, 166.6387388889 (SCAR NZL 113599) | MAPPED_FEATURE
- Safety Camp | 30 Jan 1911 (SJ 4936) | "Lat. 77.55" (decimal as printed) | none (no gazetteer feature) | JOURNAL_FIX (latitude only)
- Corner Camp | Camp 3, 5 Nov 1911 (SJ 13570) | no latitude printed | -78.033333, 169.0 (SCAR NZL 113051, "No 6 camp of the BAE" on the Ross Ice Shelf, 1 degree precision) | MAPPED_FEATURE, treat as approximate. Editor's note 24 (SJ 18549): Corner Camp to Hut Point 34 miles (stated)
- Bluff Depot | built 1911 at 79 deg S (Atkinson, vol. 2; not quoted: OCR splits numerals) | no journal fix | none | NO_FIX
- One Ton Depot / Camp | built 17 Feb 1911 (SJ 5660, 5669); found 15 Nov 1911 (SJ 13875, "130 geographical miles from Cape Evans") | Lat. 79 deg 28 1/2' S (camp) and 79 deg 29' (depot) | none | JOURNAL_FIX
- Mount Hooper Depot | Camp 17, 21 Nov 1911 (SJ 18699) / back about 9 Mar 1912 (SJ 17123) | Camp 17 "Lat. 80 deg 35'" (SJ 14013); Motor Party met two miles on in "Lat. 80 deg 32'" (SJ 14019) | none (SCAR has no Mount Hooper; "Hoopers Shoulder" at -77.531, 166.890 is on Ross Island, a different feature named after the steward) | DERIVED: depot placed at Camp 17 on the strength of the appendix table (SJ 18699), latitude 80 deg 35'
- Middle Barrier Depot | Camp 22, 26 Nov 1911 (SJ 14135); back 1 Mar 1912 (SJ 16965) | "Lat. 81 deg 35'" | none | JOURNAL_FIX (latitude)
- Southern Barrier Depot | Camp 27, 1 Dec 1911 (SJ 14287, 14292, note 18887); back 24 Feb 1912 (SJ 16830) | "Lat. 82 deg 47'" for Camp 27 | none | JOURNAL_FIX (camp latitude; depot = note 31)
- Camp 28 | 2 Dec 1911 (SJ 14317) | "Lat. 83 deg" | none | JOURNAL_FIX
- Mount Markham (seen 29 Nov 1911, SJ 14224 area; Camp 25 "Lat. 82 deg 21'") | -82.84396, 161.32886 (SCAR NZL 113836) | MAPPED_FEATURE
- Shambles Camp | Camp 31, 9 Dec 1911 (SJ 14605, note 18889); back 18 Feb 1912 (SJ 16732) | no latitude printed | none | NO_FIX; DERIVED rough: within a mile or so of the slope to the Gateway, about 83 deg 30' S 171 E (compare The Gateway)
- Lower Glacier Depot | Camp 32, 10 Dec 1911 (SJ 14695, note 18910); back 18 Feb 1912 (SJ 16732) | no latitude printed | none | NO_FIX; DERIVED rough: just inside the Gateway, about -83.6, 171 (an estimate, not a printed fix)

## Beardmore Glacier
- Mount Hope | 3 Dec 1911 (SJ 14421) | none | -83.51282, 171.28598 (SCAR NZL 113573) | MAPPED_FEATURE
- The Gateway | 9 Dec 1911 (SJ 14605, note SJ 18480) | none | -83.52635, 170.98215 (SCAR NZL 113377; "marked The Gap on Scott's map") | MAPPED_FEATURE
- Mount Kyffin | passed on the glacier | none | -83.79868, 171.7119 (SCAR NZL 113723) | MAPPED_FEATURE
- Beardmore Glacier (centre point only) | Dec 1911 to Feb 1912 | none | -84.40873, 170.66503 (NZL 112758) | MAPPED_FEATURE (a line feature: use the track chart, not the point)
- The Cloudmaker | steered for 12 Dec 1911 (SJ 14773); Camp R. 27 "beside Cloudmaker", 13 Feb 1912 (SJ 16601) | none | -84.28158, 169.43612 (NZL 113011) | MAPPED_FEATURE
- Mid Glacier Depot | back 13 Feb 1912, 3 1/2 days' food, beside the Cloudmaker (SJ 16601-16617; contents line SJ 328) | no latitude printed | none | DERIVED: at the camp beside the Cloudmaker, so about -84.3, 169.4 or a little north
- Queen Alexandra Range | -84.10795, 168.20314 (NZL 114182) | MAPPED_FEATURE
- Upper Glacier (Mount Darwin) Depot | Camp 43, 21 Dec 1911 (SJ 15090); back 7 Feb 1912 R. 21, height 7100 (SJ 16449) | "Lat. 85 deg 7'. Long. 163 deg 4'. Height about 8000 feet" (SJ 15090); Obs. 85 deg 13 1/2' 161 deg 55' (SJ 15169, next camp) | none | JOURNAL_FIX
- Mount Darwin | 8 Feb 1912 (SJ 16475) | none | -85.04865, 163.11827 (NZL 113108) | MAPPED_FEATURE
- Mount Buckley | 8 Feb 1912, Camp R. 22 under its moraine, height 6260 (SJ 16475, 16486, 16490) | none | -84.96559, 163.94146 (NZL 112892); Buckley Island -84.95, 164.0 (NZL 112891: "Wild discovered coal in 1908") | MAPPED_FEATURE. Camp itself: DERIVED, on the moraine below the peak, about -84.98 164 (nearest named feature, not a fix)

## The plateau
- Camp 37, 15 Dec 1911 | "Height about 2500. Lat. about 84 deg 8'" (SJ 14870) | JOURNAL_FIX (approximate, "about")
- Camp 53 / Three Degree Depot | 31 Dec 1911 (SJ 15446, 15462, 15467); back 31 Jan 1912 (Wilson's diary, claim c710; Scott's lines SJ 16065 and 16190 are only his worry about finding it) | "86 deg 56' S" found by Lieutenant Evans | JOURNAL_FIX
- Camp 55 (evening of 2 Jan 1912, where Scott decided to reorganise) | "Obs. 87 deg 20' 8'' S.; 160 deg 40' 53'' E." (Scott's entry of 2 January) | JOURNAL_FIX
- Camp 56 (3 Jan 1912; the parties parted on the morning of the 4th) | "Lat. 87 deg 32'" in Scott's depot note (SJ 15543); height about 9980 (SJ 15509) | JOURNAL_FIX (corrected by the pole-party author: the scout had this as Camp 55)
- "Last depot" at Camp 62 (also "Half Degree" / "Degree and half" Depot) | 10 Jan 1912 (SJ 15765); found back 25 Jan 1912 (SJ 16170) | "88 deg 29' S; 159 deg 33' E; Var. 180 deg" | JOURNAL_FIX
- Camp 66, 14 Jan 1912 (SJ 15878); lunch obs. Lat. 89 deg 20' 53" (SJ 15892) | JOURNAL_FIX
- Southern Depot (the last depot left 15 Jan 1912, four days' food; SJ 15902-15925) | no latitude printed for the depot itself; "Camp 67. Lunch obs.: Lat. 89 deg 26' 57"; Lat. dead reckoning 89 deg 33' 15" S; Long. 160 deg 56' 45" E" (SJ 15921) in the entry | DERIVED: placed at about 89 deg 26' 57" (lunch observation of that entry) | picked up again 20 Jan 1912 (SJ 16070)
- Camp 68, 16 Jan 1912 | noon sight Lat. 89 deg 42' S (SJ 15935); black flag found that afternoon (SJ 15941) | JOURNAL_FIX
- Camp 69 (Pole Camp) | 17-18 Jan 1912 | lunch "Lat. sight 89 deg 53' 37"" (SJ 15965); "1/2 to 3/4 of a mile from the Pole, so we call it the Pole Camp" (SJ 16010); height 9500 | JOURNAL_FIX
- Union Jack left | 18 Jan 1912, about 3/4 mile north of the Pole Camp (SJ 16022) | JOURNAL_FIX (distance only)
- Norwegian tent (Polheim) | found 18 Jan 1912 "about 1 1/2 miles from the Pole" (SJ 15985); the Norwegians' black flag on a sledge bearer found 16 Jan (SJ 15941), their sledge underrunner half a mile south of the Pole Camp (SJ 16017) | JOURNAL_FIX (distances). Amundsen's own estimate: lat. 89 deg 58.5' S, long. 60 deg E, rough, between 89 deg 57' and 89 deg 59' (txt line 19580; the saved text prints the degree sign as a replacement character) | GROUND_TRUTH, hindsight
- The Pole | -90 | Scott's sight 89 deg 53' 37" (SJ 15965) is his own result and was short of the Pole

## The return
- R. numbers are Scott's return camps (R. 1 = 18 Jan night). The table at SJ 18718-18754 gives the day's distance in statute miles.
- Monument Rock (Evans collapsed 17 Feb 1912; he died 12.30 A.M. 18 Feb, a day's march above the Lower Glacier Depot; SJ 16697, 16710, 16723) | no latitude printed | NO_FIX (not on SCAR under that name)
- R. 32, Shambles Camp, 18 Feb | SJ 16732 | NO_FIX
- R. 44, 1 Mar: depot flag "something under 3 miles away"; Middle Barrier depot reached afternoon 1 Mar (SJ 16965)
- R. 52, 10 Mar: Mt. Hooper depot "yesterday" (SJ 17123); "72 miles" from the previous (SJ 17086 note)
- R. 53, 11 Mar: "about 55 miles from One Ton Camp" (SJ 17149); R. 54, 12 Mar: "47 miles from the depot" (SJ 17158)
- No. 14 pony camp, 16/17 Mar | "only two pony marches from One Ton Depot" (SJ 17223) | DERIVED: about 2 x 13 = 26 miles from One Ton at the pony-march pace of Nov 1911 (SJ 13875: 13 geographical miles a day); do not print as a fix
- R. 57, 15/16 Mar blizzard; 18 Mar lunch "21 miles from the depot" (SJ 17228); 19 Mar "15 1/2 miles" (SJ 17251)
- Oates walked out 16/17 Mar, near No. 14 pony camp (SJ 17202): no position printed; body never found
- R. 60, "The Last Camp", 19 Mar (SJ 18754); "within 11 miles of depot Monday night" (SJ 17260); "depot 11 miles away" 29 Mar (SJ 17273). Scott's Speyer letter dateline "Lat. 79.5 deg" (SJ 17409). Search party's cairn note 12 Nov 1912: "Lat. 79 deg 50' S" (Cherry-Garrard, txt line 19417). The brief's "79 deg 40' S": not found in any source read. One Ton at 79 deg 29' means 11 miles south of it is about 79 deg 40' (-79.67): DERIVED, 79 deg 29' + 11' = 79 deg 40' S; this reconciles "within 11 miles" with a latitude between the Speyer 79.5 and the cairn 79 deg 50' but is arithmetic, not a printed fix

## Mapped features outside the journals
- White Island -78.133333, 167.4 (NZL 114718); Minna Bluff -78.516667, 166.416667 (NZL 113925); Mount Erebus -77.52961, 167.1671 (NZL 113250); Cape Crozier -77.51004, 169.35202 (NZL 113084)
- Bay of Whales -78.5, -164.33333 (NZL 114712; the SCAR narrative: position "has moved back and forth across 30km as the front of the Ross Ice Shelf calves"; Amundsen's 1911 bay was a different shape; the bay was eliminated in 1987 per the Cambridge paper)
- Axel Heiberg Glacier -85.43708, -164.41095 (NZL 112703; Amundsen's book names it, txt line 11096)
- Cape Evans and Hut Point as above.

## Maps (existed before January 1912?)
- Shackleton 1909, "General Map showing the Explorations and Surveys of the Expedition, 1907-09" (Geographical Journal, 1909), LoC item https://www.loc.gov/item/2002624045/ , 39 x 39 cm, rights: LoC "free to use and reuse unless a Rights Advisory statement is present" (none seen). Images https://tile.loc.gov/image-services/iiif/public:gdc:10001160v1:0012/full/pct:100.0/0/default.jpg and public:gdc:20001604:0013 (one per item 2002624044/45; confirm). BEFORE 1912: yes. Whether Scott carried it: not shown.
- Shackleton 1909, "Route and Surveys of the Southern Journey Party, 1908-09" (Marshall; Geographical Journal 1909), LoC https://www.loc.gov/item/2002624044/ , 60 x 37 cm colour. BEFORE 1912: yes. The Beardmore route Scott followed.
- "British Antarctic Expedition 1910-13: Track Chart of Main Southern Journey" (Scott's Last Expedition vol. 1, Smith, Elder & Co., 1913), Commons page https://commons.wikimedia.org/wiki/File:Track_Chart_of_Main_Southern_Journey.jpg , image https://upload.wikimedia.org/wikipedia/commons/3/30/Track_Chart_of_Main_Southern_Journey.jpg (1159 x 1510), licence "Public domain", date 1913. AFTER: drawn 1912-13. Shows depots with their latitudes and Camp numbers for the whole route; best for the staging of Pole, Last Depot, Upper Glacier, Mid Glacier, Lower Glacier, Southern Barrier, Middle Barrier, Mt Hooper, One Ton, Bluff, Corner Camp.
- "Preliminary Map showing sphere of action of British Antarctic Expedition 1910-13" (Stanford for Smith, Elder, 1913), Commons https://commons.wikimedia.org/wiki/File:Scott%27s_last_expedition_BHL48066334.jpg 3945 x 5055, categories PD-old-70-expired / PD-scan. AFTER.
- "Tracks of the Terra Nova" (BHL48066178, 3083 x 3307) and "Tracks of S.Y. Terra Nova, January to March 1912" (BHL48066170, 1606 x 2776), "Sketch map to illustrate journeys of the Western Geological Parties" (BHL48065996): same file-name pattern on Commons; all AFTER. Titles read from the scans.
- Bowers's own chart of the tracks was in use on 23 Feb 1912 (SJ 16816): a map of the party's own making, not found online.

## What the 1913 Track Chart draws differently (map agent, research/terra_nova_1912__common/route/README.md)
- The numbers printed along its line are dates, not camp numbers.
- It prints "Last Depot" on a ring at about 89 deg 11.5' S and calls the depot of 10 January (88 deg 29') the "1 1/2 Degree Depot".
- It draws the last tent only 6' south of One Ton; the journal says 11 miles and the cairn note 79 deg 50' S.
- Its Barrier marks run about 3' north of the journal's latitudes (within its 5 km fit).
