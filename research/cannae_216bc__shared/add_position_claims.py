"""Adds the position claims (p01-p09) for Kromayer's reconstruction to both Cannae dossiers. Idempotent."""
import json
S6 = json.load(open('research/cannae_216bc__shared/scouts/6-consensus.json'))
S7 = json.load(open('research/cannae_216bc__shared/scouts/7-kromayer-positions.json'))
F = json.load(open('research/cannae_216bc__shared/georeference/kromayer-features.json'))
def q(scout, ci, ei, sid):
    e = scout['claims'][ci]['evidence'][ei]
    return dict(sourceId=sid, quote=e['quote'], locator=e.get('locator', ''))
IMG = 'https://archive.org/download/kromayerveithschlachtenatlas/page/n30_w2400.jpg'
def onmap(label, region): return dict(sourceId='kromayer_atlas_6', quote=label, locator='Schlachten-Atlas, Roem. Abt. Blatt 6, Schlachtkarte (1:50,000): label printed on the map', printedOn=dict(imageUrl=IMG, region=region))
SOURCES = [
  dict(sourceId='kromayer_veith_3', url='https://archive.org/stream/antikeschlachtbd3abt1krom/antikeschlachtbd3abt1krom_djvu.txt', title='Kromayer and Veith, Antike Schlachtfelder, vol. 3 part 1: Italien (1912), full text', publisher='Internet Archive', kind='ACADEMIC'),
  dict(sourceId='kromayer_atlas_text', url=S7['claims'][3]['evidence'][0]['url'], title='Kromayer and Veith, Schlachten-Atlas zur antiken Kriegsgeschichte (1922-1929), full text', publisher='Internet Archive', kind='ACADEMIC'),
  dict(sourceId='kromayer_atlas_6', url='https://archive.org/details/kromayerveithschlachtenatlas', title='Kromayer and Veith, Schlachten-Atlas zur antiken Kriegsgeschichte, Roemische Abteilung Blatt 6: Schlacht bei Cannae (1922), scan', publisher='Internet Archive (scan of the Heidelberg University Library copy)', kind='ACADEMIC'),
  dict(sourceId='arnold_1886', url=S6['claims'][3]['evidence'][0]['url'], title='Thomas Arnold, The Second Punic War, ed. W. T. Arnold (1886), full text', publisher='Internet Archive', kind='ACADEMIC'),
  dict(sourceId='cah_viii_1930', url=S6['claims'][6]['evidence'][0]['url'], title='Cambridge Ancient History, vol. VIII (1930), full text', publisher='Internet Archive', kind='ACADEMIC'),
]
A, H = 'AT_THE_TIME', 'HINDSIGHT'
def c(cid, topic, tr, tk, text, ev, coords=None):
    return cid, topic, tr, tk, text, ev, coords
C = [
 c('p01', 'GROUND_TRUTH', H, H,
   "The site of the battle has been disputed by bank. W. T. Arnold (1886) says the left-bank view was then almost universal. Kromayer (1912) says that since the end of the nineteenth century a third view, the right bank below Cannae, had more and more gained ground, argued by Strachan-Davidson and Wilms after visiting the field. The Cambridge Ancient History (1930) places the battle on the left bank.",
   [q(S6, 3, 0, 'arnold_1886'), q(S6, 1, 0, 'kromayer_veith_3'), q(S6, 1, 1, 'kromayer_veith_3'), q(S6, 1, 2, 'kromayer_veith_3'), q(S6, 6, 0, 'cah_viii_1930')]),
 c('p02', 'PLOT', A, A,
   "Kromayer (1912) draws the Roman line of battle, following the ground, from the escarpment at Rione del Carcere to about Rione Vecchia on the road to Barletta, with the Carthaginians facing them to the south, and concludes that the battle was decided on the plain below Cannae on the south bank of the Ofanto, between the river and the road to Barletta, about 6 kilometres from the sea.",
   [q(S7, 0, 0, 'kromayer_veith_3'), q(S7, 1, 0, 'kromayer_veith_3'), q(S7, 1, 1, 'kromayer_veith_3')]),
 c('p03', 'PLOT', A, A,
   "Kromayer (1912) places the smaller Roman camp on the height of Madonna del Petto or very near it, some distance from the river.",
   [q(S7, 7, 0, 'kromayer_veith_3')]),
 c('p04', 'PLOT', A, A,
   "Kromayer and Veith place the larger Roman camp north of the river ('großes Lager der Römer') and say that Hannibal crossed over to the northern bank to meet the Romans ('zweites Lager Hannibals'), leaving a garrison in Cannae, where his magazines lay.",
   [q(S7, 3, 0, 'kromayer_atlas_text'), q(S7, 3, 1, 'kromayer_atlas_text'), q(S7, 9, 0, 'kromayer_veith_3'), q(S7, 9, 1, 'kromayer_veith_3')]),
 c('p05', 'PLOT', A, A,
   "Kromayer and Veith's map of Cannae (Schlachten-Atlas, Roman section sheet 6, 1:50,000) draws and labels four camps: the larger Roman camp north of the river, the smaller Roman camp at Madonna del Petto south of it, Hannibal's second camp north of the river by L'Oliva, and Hannibal's first camp by Monte di Canne.",
   [onmap('Großes Lager der Römer', 'upper centre, north of the river'), onmap('Kleines Lager der Römer', 'centre right, at Mad.na del Petto'),
    onmap('Zweites Lager Hannibals', 'centre left, at L\'Oliva'), onmap('Erstes Lager Hannibals', 'centre, south-west of Monte di Canne')],
   F['roman_large_camp_centre']),
 c('p06', 'PLOT', A, A,
   "Kromayer and Veith's map of Cannae draws the Romans' march as an arrow from the larger camp south-east across the river toward C. Carcere, and their line of battle in blue from R. del Carcere to Cas.e Vecchie by R. Vecchia, with a solid block in the centre and a separate, unlabelled block at each end.",
   [onmap('R. del Carcere', 'centre right, at the western end of the blue line'), onmap('Cas.e Vecchie', 'right, at the eastern end of the lines'), onmap('C. Carcere', 'centre right, where the blue arrow from the larger camp ends')],
   F['rione_del_carcere'][0]),
 c('p07', 'PLOT', H, A,
   "Kromayer and Veith's map of Cannae draws Hannibal's line in red, facing the Roman line from the south: the heavy horse ('Schwere Reiter') at the western end by the river, then Africans ('Libyer'), the Gauls and Spaniards ('Gallier und Spanier') pushed forward in the centre, Africans again, and the light horse ('Leichte Reiter') at the eastern end.",
   [onmap('Schwere Reiter', 'centre, western end of the red line'), onmap('Gallier und Spanier', 'centre, the stepped middle of the red line'), onmap('Leichte Reiter', 'right, eastern end of the red line')]),
 c('p08', 'PLOT', A, A,
   "Polybius says Hannibal pitched his camp by the same bank of the river as the larger Roman camp, and that on the day of the battle Terentius crossed the river with the troops from the larger camp and drew up the troops of the other camp beside them in the same line, the whole army facing south.",
   [q(S7, 9, 2, 'polybius_3'), dict(sourceId='polybius_3', quote="Crossing the river with those from the larger camp he at once put them in order of battle, drawing up those from the other camp next to them in the same line", locator='Polybius 3.113.1-2')]),
 c('p09', 'SETTING', A, A,
   "Kromayer (1912) says that near Stazione di Canne in March he found two places about 100 metres apart where the river could easily be waded, the water reaching about to the knee, and was told by the railway officials that such fords are found everywhere here about 100 metres apart.",
   [q(S7, 10, 1, 'kromayer_veith_3'), q(S7, 10, 2, 'kromayer_veith_3')]),
]
for side, key in (('roman', 'R'), ('carthaginian', 'K')):
    p = f'research/cannae_216bc__{side}/dossier.json'
    d = json.load(open(p))
    have = {s['sourceId'] for s in d['sources']}
    for s in SOURCES:
        if s['sourceId'] not in have: d['sources'].append(s)
    old = {x['claimId']: x for x in d['claims'] if x['claimId'].startswith('p')}
    d['claims'] = [x for x in d['claims'] if not x['claimId'].startswith('p')]
    for cid, topic, tr, tk, text, ev, coords in C:
        x = dict(claimId=cid, topic=topic, timeframe=tr if key == 'R' else tk, text=text, evidence=ev, risk='HIGH', status='SOURCED')
        if coords: x['coordinates'] = coords
        for k in ('status', 'verification', 'cutReason'):
            if k in old.get(cid, {}): x[k] = old[cid][k]
        d['claims'].append(x)
    json.dump(d, open(p, 'w'), indent=2, ensure_ascii=False)
    print(side, len(d['claims']))
