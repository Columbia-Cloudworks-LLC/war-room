"""report.py: write research/<briefingId>/report.md for the seven Stalingrad-campaign briefings from the dossiers,
corpus files, depth.py and the notes below. Rerun after any rebuild or restage."""
import json, glob, subprocess

N = {
 'blau_split_1942__german': dict(
  moment="Hitler's headquarters at Vinnitsa, 23 July 1942, as Directive No. 45 is drafted: send both army groups on at once (Stalingrad and the Caucasus together), or take them in turn.",
  notes=[
   "Halder, Gehlen and Wagner report; Halder's diary (volume VII, free on militera.lib.ru) and the OKW war diary (scanned PDFs on znaci.org) carry most of the at-the-time picture. Jodl and List are in the debrief only.",
   "Quotes first taken from a garbled archive.org OCR of the U.S. Army history were moved to the clean HyperWar chapters (`repoint.py`); three that could not be found there were dropped.",
   "Cut: Shirer's account of Hitler's outburst at Halder (a single secondary source, c045); every figure for Soviet reserves that rested on one popular site.",
   "The roads not taken rest on Ziemke and Bauer's and Doerr's assessments, attributed; Doerr is classed as a participant's testimony and used only as \"Doerr writes\"."],
  depth=[
   "No MOVE: the armies' advances before 23 July are told by front line and date in the sources, not by route, so they are shown as SWEEPs and SPANs between sourced places.",
   "No period map: none is expected at continental scale."]),
 'stalingrad_evacuation_1942__soviet': dict(
  moment="The Kremlin, by telephone to the Stalingrad front command post, night of 23 to 24 August 1942: are the factories to be evacuated across the Volga and mined, or kept working and defended?",
  notes=[
   "Re-scoped after scouting. The request was for Stalin's refusal to evacuate civilians; no document or named participant could be found for such a ban (Stelnik, 2025, calls it a legend, and the city defence committee resolved on 24 August to evacuate women and children). What is sourced is his refusal that night to evacuate or mine the factories, in Yeremenko's memoir alone. The briefing is built on that, is marked TIER_3_CONTESTED, and the debrief treats the civilian ban as an unsourced legend.",
   "Order No. 227 is quoted from its published text; figures for blocking detachments are the NKVD report's as historians print them, attributed.",
   "The third option (mine now and prepare to give the city up) is not recorded as weighed; the note says so and its outcome is given as unknowable.",
   "Chuyanov sits in the logistics chair as the party secretary responsible for the factories and the population; no intelligence officer is documented by name."],
  depth=[
   "Anchors per node (2.2) is just under the corpus median: three advisors, and Vasilevsky's line to Moscow was cut that night, so fewer cross-references are honest.",
   "Archive images: see Staging above."]),
 'stalingrad_city_1942__german': dict(
  moment="Headquarters 6th Army at Golubinsky on the Don, 13 October 1942, the eve of the attack on the Tractor Factory: one more concentrated assault, stop and build a reserve, or propose a winter line.",
  notes=[
   "The scope's premise that Paulus stripped his own flanks did not survive the sources: the reinforcements for the assault (305th Infantry Division, 14th Panzer Division, later the engineer battalions) were released from above him. The briefing says what was moved and by whom.",
   "Two advisors only (Seydlitz, Schmidt). Niemeyer (Ic) and the quartermaster have no birth year online and cannot be cast; the note says who is absent.",
   "Reworded after a refuted vote: c037 (now c313). The fact-checker removed a weather picture whose kind and place had no claim, so the one sentence mentioning rain shows no weather.",
   "The period sheet covers the city and the factories only (Gumrak, Gorodishche and Beketovka are off it); its fit is 83 m on ten points, 69 m on three held out, and extrapolated in the north-east quarter. The imprint on the sheet (a German reprint of a captured Soviet map) is not stated: its scan is served over http only, which the dossier does not accept for evidence printed on an image.",
   "Owed: c207 (Greiner's entry of 17 October naming the tractor works) is sourced but was not put to a vote, so it is not used."],
  depth=[
   "Schmidt has no portrait in any archive searched; he is listed in research/portraits-to-generate.md.",
   "Gestures on 26% of beats: most sentences read from strength returns and orders, shown as papers. No SIGNAL: the orders' receiving places are not named by the sources.",
   "The 'rain' line: see above."]),
 'uranus_1942__soviet': dict(
  moment="The Kremlin, 13 November 1942: Zhukov and Vasilevsky report on the counter-offensive; launch it as planned while 62nd Army is held on the minimum, or spend reserves in the city.",
  notes=[
   "Two advisors (Vasilevsky, Zhukov), both from their memoirs as attributed testimony, checked against the Stavka ciphers published on stalingrad1942-1943.ru.",
   "A scout mistranslated the Stavka cipher of 26 October (it withdraws tank corps to refit; it does not commit them); caught in review and corrected before authoring.",
   "Reworded after refuted votes: c226 (now c339), c249 (now c340). Restored after a second vote: c192 (Chuikov's \"refused us almost nothing\" beside \"neither units nor tanks\").",
   "62nd Army's ration and ammunition norms are given only where a source prints a figure; the popular \"minimal rations\" wording has no figure behind it and is not used."],
  depth=[
   "No SIGNAL: the reports of 13 November were made in person; earlier ciphers are shown as papers because only their text, not their route, is sourced."]),
 'stalingrad_airlift_1942__german': dict(
  moment="The Wolfsschanze, 24 November 1942: 6th Army is encircled; order a breakout, or hold and supply it by air.",
  notes=[
   "Zeitzler, Jeschonnek and Jodl report. Göring was in Paris and is in the debrief only.",
   "Göring's 600-ton assurance could not be dated to the 24th (c034 and c156 refuted twice; Ziemke gives it undated), so it is told in the debrief as undated.",
   "The aircraft figures do not agree and are set side by side, attributed: Vaughan and Donoho, Richthofen's diary as Hayward quotes it, and Greiner's note of 25 November.",
   "Cut: c171; reworded: c120 (now c321), c161 (now c322). The manifest gives the date only: an hour first entered for the decision had no source.",
   "Seven beats look far off the theater (Rastenburg, the Berghof, Vitebsk); the chart shows the theater as an island there (a skin limitation, reported to the owner)."],
  depth=[]),
 'winter_storm_1942__german': dict(
  moment="Headquarters 6th Army at Gumrak, 19 December 1942: the relief force is on the Mishkova; break out to meet it (Thunderclap), sortie only (Winter Storm), or stay.",
  notes=[
   "The scope's premise that Manstein ordered an immediate breakout on the 19th did not survive the sources: his order of that day set Winter Storm in motion and held Thunderclap for a later word. The briefing follows the order's text.",
   "Schmidt, Adam and Pickert report; Adam and Pickert sit in chairs that are not their own (disclosed in the note). Eismann's visit is told from Manstein's account, attributed.",
   "The army's tanks: 40 to 50 (Adam) against about 100 (Manstein; Ziemke and Bauer); both in the note. The figure of 80 (c068) was refuted and is not used.",
   "The relief corps' track runs through Zalivsky, a sourced waypoint added after verification."],
  depth=[
   "No advisor has a portrait: Schmidt, Adam and Pickert have no likeness in any archive searched and are listed in research/portraits-to-generate.md.",
   "The two 'Storm' lines are the operation's name, not weather."]),
 'stalingrad_surrender_1943__german': dict(
  moment="Headquarters 6th Army near Gumrak, 8 January 1943: the Soviet ultimatum; accept, ask for freedom of action, or reject it.",
  notes=[
   "The deadline is given two ways by the sources (10:00 in the text Izvestiya printed on 17 January 1943; 15:00 in Adam and a 2021 Ministry of Defence publication); the briefing states the conflict.",
   "Hube's whereabouts on the 8th: Manstein has him at Army Group Don's headquarters that day, returning; the note says so.",
   "Reworded after refuted votes: c138 (now c359), c229 (now c360). Ten note disclosures were restored after a second vote.",
   "The prisoner and return figures are each attributed (91,000; Hayward's 108,000; about 6,000 returned)."],
  depth=[
   "Schmidt and Adam have no portrait: listed in research/portraits-to-generate.md.",
   "Gestures on 27% of beats and no SIGNAL: the briefing is about a paper and returns; the ultimatum's route into the pocket is not sourced to a named place.",
   "One unplotted reveal: the Soviet side's dispositions for Operation Ring are plotted corrections rather than new points.",
   "Archive images: see Staging above."]),
}

for bid, n in N.items():
    d = json.load(open(f'research/{bid}/dossier.json')); b = json.load(open(f'public/corpus/{bid}.json'))
    cl = d['claims']; ver = sum(c['status'] == 'VERIFIED' for c in cl); cut = sum(c['status'] == 'CUT' for c in cl)
    used = json.load(open(f'research/{bid}/claims-used.json'))
    ex = b.get('exhibits', []); arch = [e for e in ex if e['provenance'] == 'ARCHIVAL']
    maps = [e for e in arch if e.get('georeference')]
    beats = sum(len(x.get('beats', [])) for x in b['nodes'].values())
    nv = len(glob.glob(f'research/{bid}/verify/**/*.votes.json', recursive=True))
    people = [b['commander']] + b['advisors']
    have = [p['name'] for p in people if p.get('portrait')]; lack = [p['name'] for p in people if not p.get('portrait')]
    depth = subprocess.run(['python3', '.claude/skills/research-battle/scripts/depth.py', bid], capture_output=True, text=True).stdout
    out = [f'# Research report: {bid}', '',
     f"- **Decision moment:** {n['moment']}",
     '- **Advisors:** ' + '; '.join(f"{a['name']} ({a['role']})" for a in b['advisors']) + '. No WEATHER advisor: nobody is documented reporting weather.',
     f"- **Counts:** {len(d['sources'])} dossier sources, {len(cl)} claims ({ver} verified by three votes, {cut} cut, the rest sourced only and unused where HIGH). The briefing cites {len(b['sources'])} sources across {len(b['nodes'])} nodes and {len(b['mapFeatures'])} map features, and rests on {len(used)} claims (claims-used.json).",
     f"- **Method:** five scouts and a gap scout per briefing, biography scouts shared across the campaign (research/stalingrad_1942__common/scouts), an author agent writing spec.py, three-vote verification of the HIGH claims used ({nv} ballots under verify/, a second round for rewordings and for restorations), a stager, and one independent fact-check (fact-check.md). The corpus file is generated from spec.py by research/stalingrad_1942__common/build.py, then `npm run stage`.",
     f"- **Skin and map:** `wwii-plotting-room`. Theater `{b['theaterId']}` is new: Natural Earth land (modern coast and river courses; the Tsimlyansk and Volgograd reservoirs did not exist), " + ("10 m contours, eight streams and four railways from open data. " if b['theaterId'] == 'STALINGRAD' else "the great rivers from Natural Earth centre lines. ") + "Coordinates are OpenStreetMap points for the places the sources name (gazetteer.md).",
     f"- **Staging:** {beats} beats, one per sentence; {len(ex)} exhibits ({len(arch)} archival, {len(ex) - len(arch)} reconstructed); {len(b.get('weather', []))} weather picture(s). "
       + (' '.join(f"Archival: {e['title']} (dated {e.get('dated', '?')}{', marked made after the moment' if e.get('afterTheFact') else ''}; {e['image']['license']})." for e in arch) or 'No archival image: see the note on searches below.')
       + (' Period map under the chart: ' + '; '.join(e['title'] for e in maps) + '.' if maps else ' No georeferenced period map.'),
     f"- **Portraits and flag:** archive likeness for {', '.join(have) or 'nobody'}" + (f"; none found for {', '.join(lack)} (to be generated: research/portraits-to-generate.md)" if lack else '') + f"; flag {'set' if b.get('flag') else 'not set'}.",
     '- **Notable cuts and caveats:**'] + [f'  - {x}' for x in n['notes']] + [
     '', '## Depth against the corpus', '', '```', depth.rstrip(), '```', '']
    if n['depth']:
        out += ['Reasons for what is left standing:', ''] + [f'- {x}' for x in n['depth']] + ['']
    open(f'research/{bid}/report.md', 'w').write('\n'.join(out) + '\n'); print(bid, ver, cut, beats, len(ex), lack)
