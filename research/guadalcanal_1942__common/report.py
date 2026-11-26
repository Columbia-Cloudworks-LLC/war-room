"""report.py: write research/<briefingId>/report.md for the eight Guadalcanal briefings from the dossiers,
corpus files and the notes below."""
import json, os, glob
NOTES = {
 'guadalcanal_landing_1942__allied': ("Vandegrift, 9 August 1942, as Turner's transports sail: how the Marines ashore hold what they have taken.",
  ["No official history records a staff conference on 9 August; the three options come from what the histories say Vandegrift weighed and from the alternative the Marine monograph names. The third (attack west) is not recorded as weighed.",
   "The food left ashore is given three ways by the official accounts (37 days, 30 days, 17 days); the briefing voices the Marine history's figure and the debrief gives the others.",
   "Cut after verification or fact-check: the 'plans assumed four days of unloading' line (not confirmed as worded), the coastwatcher/torpedo-plane warning (the source dates it to 8 August, not the 7th), the supplies 'piled on the beach' and 'defences inadequate' lines (both historians' hindsight).",
   "Pate's birth date rests on one genealogical page; Marine Corps University and NHHC biography pages refuse automated fetches."]),
 'guadalcanal_landing_1942__japanese': ("Hyakutake, Seventeenth Army, Rabaul, 13 August 1942: what to send to retake Guadalcanal, and how soon.",
  ["No record of the discussion at Rabaul is free online. Mikawa's report is drawn from the Eighth Fleet's documented reports; nothing shows he reported to Hyakutake in person.",
   "The three options are framed from documented constraints (the estimate of the enemy, the shortage of ships, the Port Moresby commitment), not from a recorded debate.",
   "Cut: Japanese Monograph 45's 'depart immediately' order (the monograph dates it 23 August, so it cannot be put on the 13th); Futami's reported doubts (one secondary source); the Navy's sinking claims beyond the Eighth Fleet figure.",
   "Truk, Guam and Palau lie off the chart and are not plotted."]),
 'tenaru_1942__allied': ("Vandegrift, evening of 20 August 1942: fresh Japanese troops are somewhere to the east and the division has one battalion in reserve.",
  ["The histories record two courses (send the reserve east, or sit tight); the third option is not recorded and is marked as such.",
   "Cates speaks for the intelligence his regiment's patrol produced: the D-2, Buckley, is left out because no free source gives his birth year, which casting needs.",
   "Cut by the fact-checker: Marine casualty figures and the detail of Vouza's torture (their claims were never put through verification), two misquotations, and 'already marching' for Ichiki at the decision moment.",
   "Miller says headquarters was 'not even certain' a force had landed; Zimmerman says 'reasonably certain'. The note says so."]),
 'tenaru_1942__japanese': ("Colonel Ichiki, east of the Ilu, night of 20 August 1942: attack the airfield tonight with the first echelon alone?",
  ["Thin record: no officer of Ichiki's staff is documented well enough to be given a voice, and no Japanese-side source for his own beliefs is free online. Three nodes, two advisers, neither of whom was present: Futami stands for the army's instructions, Tanaka for the shipping plan.",
   "The sources disagree on why he attacked at once (shaken at being discovered: Hough, Miller; encouraged by reports of an American withdrawal to Tulagi: Japanese Monograph 45) and on how he died; the debrief gives both.",
   "Cut: the pre-written diary story, the detachment's rations and guns, named company officers, Ichiki's birthplace (none sourced on an opened page); 'the Americans know you are ashore' (its claim was not verified).",
   "The wait and inland options are not recorded as put to him."]),
 'edsons_ridge_1942__allied': ("Vandegrift, afternoon of 13 September 1942: how the ridge south of Henderson Field is to be held tonight.",
  ["Only Edson's 'just testing' remark is recorded speech. Thomas carries the wider picture and Edson the enemy he had fought; the D-2 is left out for want of a sourced birth year.",
   "Nothing free online was found for Turner's visit of 12 September with Ghormley's message, so it is not used.",
   "Cut: the division's 7,000 estimate before the gate (written afterwards); Marine casualty figures, the 600 Japanese dead found, and the 7th Marines' landing date (not verified); the 'Turner' attribution of a remark the source gives to Ghormley.",
   "The histories record the withdrawal and the reserve's move as Edson's and the division's, not as an order of Vandegrift's; the note says so. The ridge is plotted at the modern memorial; hill numbers are not in the official histories."]),
 'edsons_ridge_1942__japanese': ("Major General Kawaguchi, 13 September 1942, after the first night's scattered attack: attack again tonight?",
  ["Thin record: three nodes, two advisers, neither with him (Futami for the army's orders and estimates; Oka, thirty miles west, for the detachment's plan). Battalion commanders are not named in any free official history opened.",
   "What happened on the first night comes from the Marine Corps History Division's raider study (Hoffman).",
   "Cut: Kawaguchi's request about naval gunfire (the NIDS PDF could not be read by two of three verifiers), the Combined Fleet 'kept supporting' line (wrong attribution), the 'third attack far less intense' detail, any surrender-ceremony story.",
   "Tasimboko is not in the gazetteers used and is plotted at Taivu Point."]),
 'guadalcanal_naval_1942__allied': ("Halsey, Noumea, afternoon of 13 November 1942: send the last two battleships into the waters off Savo?",
  ["Sources: Halsey's own account (free on the Thayer site), the ONI combat narrative, and the Marine and Army histories. Morison is not free online and is not cited.",
   "Halsey dates his order to the afternoon of the 13th and the ONI narrative times it at 1653; the briefing follows Halsey.",
   "Turner and Kinkaid were not in the room; their reports are their documented estimate and task-force state. Browning's birth date rests on one genealogical page.",
   "Cut by the fact-checker as not knowable at Noumea before the order: Task Force KING's position (Halsey says it kept radio silence; it appears only in the debrief), the late-afternoon report of the crippled Kongo-class battleship, Vandegrift's tribute, and the battleships' thirty hours together (the source dates that to the 14th).",
   "Corrected after verification: the false carrier report and the Henderson aircraft count belong to 12 November; Hiei was 'smoking', not 'burning'; 'Task Force Love' is not in the Marine history. No free named-historian assessment of the options not taken was reachable (NHHC, USNI, NWC Review all refused automated access)."]),
 'guadalcanal_naval_1942__japanese': ("Yamamoto, Combined Fleet, evening of 13 November 1942: bring the convoy on and bombard again?",
  ["The weakest-sourced of the eight. Every timed Japanese order came from one ship-movement site (combinedfleet.com) and none could be confirmed from a second publisher, so all were cut: Yamamoto relieving Abe and ordering Kondo south, the 1838 order not to scuttle Hiei, the 1530 abandon-ship order, Junyo/Kongo/Haruna as distant cover, the 1,370-shell count.",
   "What remains rests on the U.S. official histories, USSBS interrogations and Tanaka's account as quoted by the Marine history. Those credit the order sending Kondo south to 'headquarters at Rabaul' and the convoy attempt to 'the local commanders'; the briefing puts the decision to the player as Yamamoto's and says so in the note.",
   "Abe was dropped as an adviser: no confirmable source ties his own words to the night. Ugaki's diary is not free online.",
   "Truk is not named in the setting (its only source was the cut site)."]),
}
for bid,(moment,notes) in NOTES.items():
    d=json.load(open(f'research/{bid}/dossier.json')); b=json.load(open(f'public/corpus/{bid}.json'))
    cl=d['claims']; ver=sum(c['status']=='VERIFIED' for c in cl); cut=sum(c['status']=='CUT' for c in cl)
    used=json.load(open(f'research/{bid}/claims-used.json'))
    ex=b.get('exhibits',[]); arch=[e for e in ex if e['provenance']=='ARCHIVAL']
    beats=sum(len(n.get('beats',[])) for n in b['nodes'].values())
    nv=len(glob.glob(f'research/{bid}/verify/batch-*.votes.json'))
    out=[f'# Research report: {bid}','',f'- **Decision moment:** {moment}',
     '- **Advisers:** '+'; '.join(f"{a['name']} ({a['role']})" for a in b['advisors'])+'. No WEATHER adviser: nobody is documented reporting weather.',
     f"- **Counts:** {len(d['sources'])} dossier sources, {len(cl)} claims ({ver} verified by 3 votes, {cut} cut, the rest sourced only). The briefing cites {len(b['sources'])} sources across {len(b['nodes'])} nodes and {len(b['mapFeatures'])} map features, and draws on {len(used)} claims (claims-used.json).",
     f"- **Method (lean, shared with the other side):** 2 side-specific scouts plus 3 shared scouts (positions, outcome, counterfactuals) in research/{bid.split('__')[0]}__shared, plus two biography scouts for all four battles; 3-vote verification of the HIGH claims the briefing uses ({nv} ballots in this dossier's verify folder; claims shared with the other side verified once); one independent fact-check (fact-check.md). All subagents ran on Sonnet. The briefing text is generated from spec.py by research/guadalcanal_1942__common/build.py.",
     "- **Risk decisions:** appointments and birth details from reference biographies were treated as LOW when the quote was machine-found, as in earlier runs. A HIGH claim resting on a single secondary publisher was sent to verifiers with the instruction to find a second publisher, and cut when none was found.",
     f"- **Skin and map:** `wwii-plotting-room` (the right era). Theater `{b['theaterId']}` is new: "+("OpenStreetMap coastline for islands wholly inside the frame, open-data streams and relief (no roads: the 1942 tracks are not the modern network). " if b['theaterId']=='GUADALCANAL' else "Natural Earth 10m coastline from Papua to the southern Solomons. ")+"Coordinates are modern GeoNames/OpenStreetMap points for the places the sources name (research/guadalcanal_1942__common/gazetteer.md).",
     f"- **Staging:** {beats} beats, one per sentence; {len(ex)} exhibits ({len(arch)} archival, {len(ex)-len(arch)} reconstructed). "+(' '.join(f"Archival: {e['title']} (dated {e.get('dated','?')}{', marked made after the moment' if e.get('afterTheFact') else ''}; {e['image']['license']})." for e in arch) or 'No archival image met the sourcing and fog-of-war rules.')+" No period map with an open licence and enough control points was found, so nothing is laid under the chart.",
     '- **Notable cuts and caveats:**']+[f'  - {n}' for n in notes]
    open(f'research/{bid}/report.md','w').write('\n'.join(out)+'\n'); print(bid, ver, cut, beats, len(ex))
