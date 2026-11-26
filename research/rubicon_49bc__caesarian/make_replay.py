"""make_replay.py: writes the replays of the two January 49 BC briefings from one choreography.

    python3 -I research/rubicon_49bc__caesarian/make_replay.py
        -> research/rubicon_49bc__caesarian/replay.json        (Caesar's telling, from the crossing)
        -> research/rome_abandoned_49bc__pompeian/replay.json  (Pompey's telling, from 17 January)
    then: npm run stage -- <briefingId>   for each

Edit this file, not the replay.json files. The campaign is researched and choreographed once (places,
forces, the Brundisium harbour plan); each side tells it from its own order, with its own allegiances,
`otherwise`, advice callouts and claim ids (the two dossiers number the same claims differently:
`K` below maps one name to the id in each).
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RB, RM = 'rubicon_49bc__caesarian', 'rome_abandoned_49bc__pompeian'
GAZ = 'research/civil_war_49bc__common/gazetteer.md'
OSM = 'npm run -s gaz -- find ITALIA_BRUNDISIUM (OpenStreetMap, extract sud-261119)'

# ---------------------------------------------------------------------------------------------
# Places (shared). Towns are the gazetteer's; camps, tracks and the harbour sketch are drawn.
# ---------------------------------------------------------------------------------------------
def P(lat, lon, label, src):
    return {'lat': lat, 'lon': lon, 'label': label, 'from': src}

PLACES = {
    'rome': P(41.89332, 12.482932, 'Rome', GAZ),
    'ariminum': P(44.059389, 12.568437, 'Ariminum', GAZ),
    'arim_in': P(44.066, 12.585, 'Ariminum', GAZ + '; offset so two forces do not stack'),
    'rubicon': P(44.0926, 12.39599, 'Rubicon (traditional site)', GAZ + ': the Roman bridge at Savignano; which stream was the Rubicon is disputed'),
    'rub_n': P(44.104, 12.378, 'Provincial bank', 'the briefing\'s setting; drawn beside the traditional site'),
    'rub_s': P(44.086, 12.412, 'Italian bank', 'drawn beside the traditional site'),
    'hort': P(44.076, 12.482, 'Road to Ariminum', 'the briefing\'s zone_hortensius plot'),
    'pisaurum': P(43.909811, 12.913123, 'Pisaurum', GAZ),
    'fanum': P(43.842417, 13.014663, 'Fanum', GAZ),
    'ancona': P(43.617014, 13.517098, 'Ancona', GAZ),
    'auximum': P(43.486136, 13.482407, 'Auximum', GAZ),
    'aux_camp': P(43.515, 13.50, 'Before Auximum', 'drawn: Caesar "proceeds to Auximum"'),
    'aux_way': P(43.40, 13.42, 'From Auximum', 'drawn: where Varus was overtaken is not given'),
    'picenum': P(43.33, 13.56, 'Picenum', 'drawn: where the Twelfth overtook Caesar is not given'),
    'picenum2': P(43.40, 13.62, 'Picenum', 'drawn'),
    'cingulum': P(43.373841, 13.216313, 'Cingulum', 'npm run -s gaz -- find ITALIA "Cingoli" (node/70981451)'),
    'arretium': P(43.462896, 11.878167, 'Arretium', GAZ),
    'iguvium': P(43.35176, 12.577296, 'Iguvium', GAZ),
    'igu_in': P(43.37, 12.60, 'Iguvium', GAZ + '; offset'),
    'igu_way': P(43.22, 12.62, 'From Iguvium', 'drawn: the road Thermus took is not given'),
    'asculum': P(42.854619, 13.575504, 'Asculum', 'npm run -s gaz -- find ITALIA "Ascoli Piceno" (node/70978814)'),
    'asc_a': P(42.885, 13.60, 'Before Asculum', 'drawn'),
    'asc_b': P(42.905, 13.555, 'Before Asculum', 'drawn'),
    'asc_way': P(42.55, 13.70, 'Towards Corfinium', 'drawn: Vibullius took Spinther\'s men on to Corfinium'),
    'corfinium': P(42.124175, 13.842489, 'Corfinium', GAZ),
    'camp1a': P(42.131, 13.868, 'Caesar\'s first camp', 'rp_02: "close to the wall"; the side is not given and is drawn'),
    'camp1b': P(42.143, 13.843, 'Caesar\'s first camp', 'rp_02; drawn'),
    'camp2': P(42.108, 13.822, 'Second camp (Curio)', 'rp_02: "the other side of the town"; drawn'),
    'corf_n': P(42.30, 13.80, 'From the north', 'drawn: the Eighth legion\'s road is not given'),
    'sulmo': P(42.047423, 13.927011, 'Sulmo', GAZ),
    'teanum': P(41.251084, 14.067151, 'Teanum', GAZ),
    'capua': P(41.079906, 14.256419, 'Capua', GAZ),
    'appia': P(41.47, 13.20, 'On the road south', 'drawn'),
    'luceria': P(41.508273, 15.337647, 'Luceria', GAZ),
    'luc_in': P(41.53, 15.37, 'Luceria', GAZ + '; offset'),
    'larinum': P(41.80057, 14.910742, 'Larinum', GAZ),
    'apulia1': P(41.56, 15.27, 'Apulia', 'Caesar "arrives in Apulia" through the Larinates; the halting place is drawn'),
    'apulia2': P(41.66, 15.12, 'Apulia', 'drawn'),
    'apulia3': P(41.75, 15.0, 'Apulia', 'drawn'),
    'canusium': P(41.219631, 16.067466, 'Canusium', GAZ),
    'brundisium': P(40.637541, 17.945496, 'Brundisium', GAZ),
    'dyrr': P(41.0, 18.95, 'Towards Dyrrachium', 'direction drawn: Dyrrachium (Durres) lies across the Adriatic, east of the chart'),
    # Brundisium, close in. Modern shore and modern names: see the ground note.
    'channel': P(40.644803, 17.951742, 'Harbour mouth', OSM + ': locality "Canale Pigonati" (node/8686999796), today\'s entrance channel'),
    'mole_n0': P(40.6457, 17.9506, 'North shore of the mouth', 'drawn beside the channel'),
    'mole_n1': P(40.6451, 17.9514, 'Mole, north', 'rp_07; drawn'),
    'mole_s0': P(40.6439, 17.9529, 'South shore of the mouth', 'drawn beside the channel'),
    'mole_s1': P(40.6445, 17.9521, 'Mole, south', 'rp_07; drawn'),
    'camp_w': P(40.6338, 17.9348, 'Before the walls', 'drawn on the landward side, outside today\'s Porta Mesagne (' + OSM + ')'),
    'camp_n': P(40.6472, 17.9492, 'North shore', 'drawn at the head of the northern mole'),
    'camp_s': P(40.6428, 17.9547, 'South shore', 'drawn at the head of the southern mole'),
    'quay': P(40.6402, 17.9492, 'Off the town', 'drawn: Pompey\'s anchorage is not given'),
    'quay2': P(40.6396, 17.9476, 'Waterfront', OSM + ': Piazza delle Capitanerie di Porto / Via del Mare'),
    'towers': P(40.6436, 17.9504, 'Inside the mouth', 'rp_08: "close to Caesar\'s works"; drawn'),
    'outer': P(40.6535, 17.9625, 'Outer roads', 'drawn: out through the mouth'),
    'town_n': P(40.6350, 17.9420, 'In the town', 'drawn'),
    # frames
    'f_river': P(44.085, 12.47, 'The Rubicon and Ariminum', 'frame'),
    'f_north': P(43.35, 12.75, 'Umbria and Picenum', 'frame'),
    'f_italy': P(42.35, 14.35, 'Central Italy', 'frame'),
    'f_rome': P(41.55, 13.45, 'Rome to Capua', 'frame'),
    'f_camp': P(41.45, 14.55, 'Campania and Apulia', 'frame'),
    'f_corf': P(42.092, 13.885, 'Corfinium and Sulmo', 'frame'),
    'f_relief': P(41.85, 14.6, 'Corfinium to Luceria', 'frame'),
    'f_south': P(41.35, 15.95, 'Apulia', 'frame'),
    'f_harb': P(40.6415, 17.9475, 'Brundisium harbour', 'frame'),
}
HARBOUR = [  # today's inner harbour, sketched from waterfront features in OpenStreetMap
    (40.6452, 17.9500), (40.6442, 17.9470), (40.6440, 17.9400), (40.6425, 17.9330), (40.6405, 17.9290),
    (40.6392, 17.9320), (40.6408, 17.9372), (40.6412, 17.9423), (40.6422, 17.9440), (40.6413, 17.9468),
    (40.6406, 17.9477), (40.6394, 17.9486), (40.6360, 17.9480), (40.6328, 17.9470), (40.6310, 17.9462),
    (40.6330, 17.9500), (40.6370, 17.9515), (40.6410, 17.9520), (40.6438, 17.9512),
]
for i, (la, lo) in enumerate(HARBOUR):
    PLACES[f'h{i}'] = P(la, lo, 'Harbour shore (sketch)', OSM + ': sketched between the Monumento al Marinaio, Via Amerigo Vespucci, Castello Svevo, Largo Sciabiche, Via Lenio Flacco, the Colonne Romane, Via Dogana, Via del Mare and Via Spalato')

# ---------------------------------------------------------------------------------------------
# Claims: one name, the id in each dossier (rubicon, rome). rp_ ids are the same in both.
# ---------------------------------------------------------------------------------------------
K = {
    'force13': ('c125', 'c113'),          # 5,000 foot and 300 horse
    'summoned': ('c007', 'rp_c007'),      # set out with the Thirteenth, met the tribunes at Ariminum, summoned the rest
    'cohorts': ('c320', 'c314'),          # Arretium five cohorts; Pisaurum, Fanum, Ancona one each
    'holmes15': ('rp_p156', 'c156'),      # Holmes: Ariminum 12 January; the towns secured by the 15th
    'lentulus': ('c326', 'c418'),         # inner treasury opened, fled on a false report
    'daybefore': ('c327', 'c015'),        # Pompey left the day before, for the legions in Apulia
    'holmes17': ('rp_p152', 'c152'),      # Holmes: 17 January, consuls next day
    'edict': ('rp_p016', 'c016'),         # Plutarch: edict, late in the evening
    'money': ('rp_p163', 'c163'),         # Cicero 26 January: public money left for Caesar
    'offer': ('c332', 'c135'),            # Caesar's terms
    'teanum': ('c335', 'c179'),           # 23 January at Teanum; accepted on condition
    'nodate': ('c334', 'c328'),           # no date fixed, conference refused
    'luceria5': ('c280', 'c274'),         # Cicero 5 February: Pompey said to be at Luceria
    'fourteen': ('rp_p185', 'c185'),      # Pompey 17 February: cannot trust the two legions; fourteen cohorts
    'doubtful': ('rp_p131', 'c131'),
    'mommsen': ('c373', 'c367'),          # two weak legions of 7,000 at Luceria
    'thermus5': ('c281', None),           # Thermus held Iguvium with five cohorts
    'thermus': ('c339', 'c333'),
    'varus': ('c337', 'c331'),
    'picenum': ('c338', 'c332'),          # Picenum glad; Spinther deserted by a great part
    'cingulum': ('c292', 'c286'),
    'twelfth': ('c340', 'c269'),
    'spinther10': ('c283', 'c277'),
    'domitius': ('c284', 'c278'),         # about twenty cohorts, and Vibullius's thirteen
    'dom_letter': ('rp_p184', 'c184'),    # Pompey 10 February: twelve and fourteen, on the march to join him
    'eighth': ('c341', 'c335'),
    'reply': ('c343', 'c337'),            # Pompey's reply to Domitius
    'norisk': ('rp_p189', 'c189'),        # Pompey to Domitius 17 February
    'seized': ('c344', 'c338'),
    'fifty': ('c345', 'c339'),
    'freed': ('c346', 'c340'),
    'oath': ('rp_p340', 'c340'),
    'appian_dom': ('c349', 'c343'),
    'seven': ('c347', 'c341'),
    'canusium': ('c298', 'c292'),
    'six': ('c357', 'c351'),
    'matius': ('c359', 'c196'),
    'holmes_mar': ('rp_p197', 'c197'),
    'sixty': ('c360', 'c354'),
    'mommsen_road': ('c374', 'c368'),     # Caesar chose Luceria, not Rome
    'levy1': ('rp_p129', 'c129'),
    'levy2': ('rp_p183', 'c183'),
}
for n in ('01', '02', '03', '05', '06', '07', '08', '09', '10', '11', '13'):
    K['rp_' + n] = ('rp_' + n, 'rp_' + n)


def build(view):
    """view: 'C' for Caesar's telling (the Rubicon briefing), 'P' for Pompey's (Rome abandoned)."""
    col = 0 if view == 'C' else 1

    def c(*names):
        out = []
        for n in names:
            i = K[n][col] if n in K else n   # a bare dossier id is passed through
            if i and i not in out:
                out.append(i)
        return out

    def al(side):
        return 'FRIENDLY' if side == view else 'ENEMY'

    forces = []

    def force(fid, side, label, kind, claims, **kw):
        forces.append({'forceId': fid, 'label': label, 'allegiance': al(side), 'kind': kind, **kw, 'claims': claims})

    # -- Caesar's
    if view == 'C':
        force('xiii', 'C', 'Thirteenth legion', 'INFANTRY', c('force13', 'summoned'), strength=5000, position='@rub_n', featureId='zone_13th')
        force('hortensius', 'C', 'Hortensius\'s party', 'INFANTRY', c('c073'), position='@hort', featureId='zone_hortensius')
        force('antony', 'C', 'Antony, five cohorts', 'INFANTRY', c('cohorts', 'rp_03'))
    else:
        force('xiii', 'C', 'Caesar: Thirteenth legion', 'INFANTRY', c('force13', 'cohorts'), strength=5000, position='@ariminum', featureId='unit_ariminum')
        force('antony', 'C', 'Antony, five cohorts', 'INFANTRY', c('cohorts', 'rp_03'), position='@arretium', featureId='site_arretium')
    force('curio', 'C', 'Curio, three cohorts', 'INFANTRY', c('rp_01'))
    force('xii', 'C', 'Twelfth legion', 'INFANTRY', c('twelfth'))
    force('viii', 'C', 'Eighth legion and new levies', 'INFANTRY', c('eighth'))
    # -- Pompey's
    force('pompey', 'P', 'Pompey', 'PEOPLE', c('daybefore', 'edict'), position='@rome', **({'featureId': 'site_rome'} if view == 'C' else {}))
    force('senate', 'P', 'Consuls and Senate', 'PEOPLE', c('lentulus', 'daybefore'), position='@rome', **({'featureId': 'site_rome'} if view == 'P' else {}))
    force('legions', 'P', 'Pompey\'s two legions', 'INFANTRY', c('mommsen', 'luceria5', 'daybefore'), strength=7000, position='@luc_in',
          featureId='zone_capua' if view == 'C' else 'zone_legions')
    force('thermus', 'P', 'Thermus\'s cohorts', 'INFANTRY', c('thermus5', 'thermus'), position='@iguvium')
    force('varus', 'P', 'Attius Varus\'s cohorts', 'INFANTRY', c('varus'), position='@auximum')
    force('spinther', 'P', 'Lentulus Spinther, ten cohorts', 'INFANTRY', c('spinther10'), position='@asculum')
    force('domitius', 'P', 'Domitius\'s cohorts', 'INFANTRY', c('domitius', 'dom_letter'), position='@corfinium')
    force('fleet', 'P', 'Pompey\'s transports', 'TRANSPORT', c('rp_06', 'rp_09'))
    force('towerships', 'P', 'Tower ships', 'WARSHIP', c('rp_08'))

    ground = {
        'note': 'Brundisium harbour, sketched. Caesar says only that he built piers and a dam from each shore where the mouth was narrowest and moored rafts beyond them: the moles are drawn at today\'s entrance channel (Canale Pigonati), and the harbour is today\'s shore, sketched from OpenStreetMap, not the shore of 49 BC. The chart\'s own coast is too coarse to show the harbour.',
        'claims': c('rp_07'),
        'marks': [
            {'shape': 'AREA', 'points': [f'@h{i}' for i in range(len(HARBOUR))], 'label': 'Inner harbour (today\'s shore, sketched)'},
            {'shape': 'LINE', 'points': ['@mole_n0', '@mole_n1'], 'label': 'Caesar\'s mole and rafts', 'allegiance': al('C')},
            {'shape': 'LINE', 'points': ['@mole_s0', '@mole_s1'], 'label': 'Caesar\'s mole', 'allegiance': al('C')},
        ],
    }

    def E(kind, **kw):
        return {'kind': kind, **kw}

    def shot(text, claims, events, caveat=None, frame=None, advice=None, tally=None):
        s = {'text': text}
        if caveat: s['caveat'] = caveat
        s['claims'] = claims
        if frame: s['frame'] = {'center': '@' + frame[0], 'spanKm': frame[1]}
        s['events'] = events
        if tally: s['tally'] = [{'label': l, 'value': v, 'allegiance': al(side)} for l, v, side in tally]
        if advice: s['advice'] = dict(zip(('advisorRole', 'nodeId', 'said', 'verdict'), advice))
        return s

    def scene(title, when, light, frame, shots):
        return {'title': title, 'when': when, 'light': light, 'frame': {'center': '@' + frame[0], 'spanKm': frame[1]}, 'shots': shots}

    # ---- pieces of choreography both tellings use ------------------------------------------------
    ev_iguvium = [
        E('ENTER', force='curio', **{'from': '@pisaurum'}, to='@igu_in', start=0, end=0.6),
        E('ROUT', force='thermus', to='@igu_way', start=0.3, end=0.75),
        E('DESTROY', force='thermus', how='DISPERSED', start=0.75, end=1),
    ]
    ev_auximum = [
        E('MOVE', force='xiii', to='@aux_camp', via=['@pisaurum', '@fanum', '@ancona'], start=0, end=0.6),
        E('ROUT', force='varus', to='@aux_way', start=0.45, end=0.8),
        E('DESTROY', force='varus', how='DISPERSED', start=0.8, end=1),
    ]
    ev_twelfth = [
        E('MOVE', force='xiii', to='@picenum', start=0, end=0.5),
        E('ENTER', force='xii', **{'from': '@ancona'}, to='@picenum2', start=0.2, end=1),
        E('NOTE', at='@cingulum', text='Cingulum sends envoys'),
    ]
    ev_asculum = [
        E('MOVE', force='xiii', to='@asc_a', start=0, end=0.6),
        E('MOVE', force='xii', to='@asc_b', start=0, end=0.6),
        E('ROUT', force='spinther', to='@asc_way', start=0.25, end=0.8),
        E('LOSS', force='spinther', severity='RUINOUS', start=0.5, end=0.8),
        E('LEAVE', force='spinther', to='@corfinium', start=0.82, end=1),
    ]
    ev_camp = [
        E('MOVE', force='xiii', to='@camp1a', start=0, end=0.8),
        E('MOVE', force='xii', to='@camp1b', start=0.1, end=0.9),
    ]
    ev_sulmo = [
        E('LEAVE', force='antony', start=0, end=0.02),   # he had rejoined from Arretium: no source says when
        E('ENTER', force='antony', **{'from': '@camp1a'}, to='@sulmo', start=0.03, end=0.5),
        E('NOTE', at='@sulmo', text='Gates opened: seven cohorts go over'),
        E('LEAVE', force='antony', to='@camp1a', start=0.6, end=1),
    ]
    ev_eighth = [
        E('ENTER', force='viii', **{'from': '@corf_n'}, to='@camp2', via=None, start=0, end=0.8),
        E('NOTE', at='@camp2', text='Second camp; earthwork begun'),
    ]
    del ev_eighth[0]['via']
    ev_surrender = [
        E('DESTROY', force='domitius', how='SURRENDERED', start=0.2, end=0.8),
        E('NOTE', at='@corfinium', text='Fifty senators and knights let go'),
    ]
    ev_south = [
        E('MOVE', force='legions', to='@brundisium', via=['@canusium'], start=0, end=0.85),
        E('MOVE', force='senate', to='@quay2', start=0, end=0.85),
        E('MOVE', force='xiii', to='@apulia1', via=['@larinum'], start=0.1, end=1),
        E('MOVE', force='xii', to='@apulia2', via=['@larinum'], start=0.15, end=1),
        E('MOVE', force='viii', to='@apulia3', via=['@larinum'], start=0.2, end=1),
        E('NOTE', at='@canusium', text='Pompey leaves, 21 February'),
    ]
    ev_sail1 = [
        E('ENTER', force='fleet', to='@quay', start=0, end=0.1),
        E('LEAVE', force='senate', to='@dyrr', start=0.1, end=0.6),
        E('LEAVE', force='fleet', to='@dyrr', start=0.12, end=0.62),
        E('MOVE', force='xiii', to='@camp_w', via=['@canusium'], start=0.3, end=1),
        E('MOVE', force='xii', to='@camp_n', via=['@canusium'], start=0.32, end=1),
        E('MOVE', force='viii', to='@camp_s', via=['@canusium'], start=0.34, end=1),
    ]
    ev_moles = [E('NOTE', at='@channel', text='Moles from both shores; rafts with towers')]
    ev_towers = [
        E('ENTER', force='towerships', **{'from': '@quay'}, to='@towers', start=0, end=0.4),
        E('FIRE', force='towerships', at='@mole_n1', weapon='ARROWS', start=0.4, end=1),
        E('FIRE', force='xii', target='towerships', weapon='ARROWS', start=0.45, end=1),
        E('FIRE', force='viii', target='towerships', weapon='ARROWS', start=0.5, end=1),
        E('NOTE', at='@channel', text='Moles from both shores; rafts with towers'),
    ]
    ev_return = [
        E('ENTER', force='fleet', **{'from': '@outer'}, to='@quay', start=0, end=0.9),
        E('MOVE', force='towerships', to='@quay2', pace='WITHDRAW', start=0.3, end=0.9),
        E('NOTE', at='@channel', text='Ninth day: the work half done'),
    ]
    ev_embark = [
        E('MOVE', force='legions', to='@quay2', start=0.3, end=1),
        E('NOTE', at='@town_n', text='Gates blocked, streets trenched and staked'),
    ]
    ev_sail2 = [
        E('LEAVE', force='fleet', to='@outer', start=0, end=0.55),
        E('LEAVE', force='legions', to='@outer', start=0.02, end=0.55),
        E('LEAVE', force='towerships', to='@outer', start=0.05, end=0.55),
        E('MOVE', force='xiii', to='@quay2', via=['@brundisium'], start=0.35, end=1),
        E('NOTE', at='@mole_s1', text='Two ships taken on the mole'),
    ]
    cav_dates = ('Caesar gives no day. Matius and Trebatius wrote to Cicero that Pompey left with all his forces on 15 March and that Caesar entered the town next day; '
                 'Holmes (1923) argues from Caesar\'s nine days for the 17th. Plutarch has every transport away except two with a few soldiers aboard.')
    cav_thirty = ('Six legions, three of them veteran, and the twenty cohorts are Caesar\'s figures; he says only that the consuls had taken "a great part of the army". Thirty cohorts is Plutarch\'s number. '
                  'The roads the armies took are not given and the tracks are drawn.')
    cav_corf = ('Caesar counts about twenty cohorts of Domitius\'s own and thirteen brought in by Vibullius; Pompey\'s letter of 10 February says twelve and fourteen, and shows he expected them to march to him. '
                'Which side of the town the camps lay on is not recorded: they are drawn.')
    cav_harbour = ('Caesar\'s own description. The moles are drawn at today\'s harbour mouth and the shore is today\'s, sketched: where the camps stood is not recorded.')

    # =============================================================================================
    if view == 'C':
        title = 'Sixty days'
        otherwise = {
            'text': 'History records a different order. Caesar crossed the Rubicon that night with the Thirteenth legion and was in Ariminum by daybreak. '
                    'He said afterwards that he had left his province to defend himself against his enemies, to restore the tribunes driven from Rome, and to free himself and the Roman people from a small faction.',
            'claims': c('c031', 'c038', 'summoned', 'c209'),
        }
        scenes = [
            scene('The river', 'About 10 January, by night', 'NIGHT', ('f_river', 34), [
                shot('Caesar crossed that night with the Thirteenth legion: five thousand foot and three hundred horse. He did not wait for the legions beyond the Alps.',
                     c('force13', 'rp_p113', 'c140', 'c145', 'c016', 'c032', 'c036', 'summoned', 'c192'),
                     [E('MOVE', force='xiii', to='@rub_s'), E('MOVE', force='hortensius', to='@arim_in'), E('NOTE', at='@rubicon', text='Rubicon (traditional site)')],
                     caveat='The day is modern reckoning: Holmes (1923) argues for 11 January and cites Frank for the night of the 10th. The words at the river are each a later author\'s: Suetonius has "The die is cast"; Plutarch has him call out in Greek "Let the die be cast"; Appian has him say that to leave the stream uncrossed would breed manifold distress for him, and to cross it, for all mankind. Caesar\'s own account never names the river: he says he set out for Ariminum with the Thirteenth. The numbers are Appian\'s and Plutarch\'s, who adds that the rest of the army was beyond the Alps. Appian says the Senate had thought he would not venture with so small a force. Which stream was the Rubicon is disputed; it is drawn at the traditional site.',
                     advice=('LOGISTICS', 'log_legions', 'In December I urged you to bring your whole army together now and lead it to Rome.', 'UNHEEDED'),
                     tally=[('Caesar\'s army in Italy', 'one legion: 5,000 foot, 300 horse', 'C')]),
                shot('By daybreak he was in Ariminum. Hortensius and his officers had gone ahead to seize it with nothing but their swords, and the tribunes driven from Rome met him there.',
                     c('c031', 'c038', 'c073', 'summoned', 'c197'),
                     [E('MOVE', force='xiii', to='@ariminum')],
                     caveat='Plutarch says before daybreak, Appian about daybreak. That the tribunes met him at Ariminum is Caesar\'s own statement; Appian has them reach him before the crossing.',
                     advice=('OPS', 'ops_river', 'Hortensius has gone ahead with the centurions and other officers to occupy Ariminum, carrying their swords and nothing else.', 'BORNE_OUT')),
            ]),
            scene('The towns open', 'January and February', 'DAY', ('f_north', 300), [
                shot('From Ariminum he sent Antony over the mountains to Arretium with five cohorts, and put a cohort each into Pisaurum, Fanum and Ancona.',
                     c('cohorts', 'holmes15'),
                     [E('LEAVE', force='hortensius', start=0, end=0.2), E('ENTER', force='antony', **{'from': '@ariminum'}, to='@arretium'),
                      E('NOTE', at='@pisaurum', text='One cohort'), E('NOTE', at='@fanum', text='One cohort'), E('NOTE', at='@ancona', text='One cohort')],
                     caveat='Caesar places this after the talks had failed; Holmes (1923) has him in Ariminum on 12 January and the four towns secured by the 15th.'),
                shot('The news emptied Rome. Pompey left for his legions, and the next day the consul Lentulus fled on a false report that Caesar\'s cavalry had come.',
                     c('lentulus', 'daybefore', 'holmes17', 'money'),
                     [E('MOVE', force='pompey', to='@teanum', via=['@appia'], start=0, end=1), E('MOVE', force='senate', to='@capua', via=['@appia'], start=0.35, end=1)],
                     caveat='Caesar\'s account, which has Lentulus open the inner treasury before he fled. Holmes dates Pompey\'s going to 17 January and the consuls\' to the 18th. Cicero wrote on 26 January that the public money had been left for Caesar. The roads they took are drawn.',
                     frame=('f_italy', 450)),
                shot('Envoys passed between them. Pompey\'s answer was that Caesar must go back to Gaul and disband; it fixed no day for Pompey to leave for Spain, and refused a meeting.',
                     c('offer', 'c333', 'nodate', 'teanum'),
                     [E('NOTE', at='@teanum', text='23 January: Caesar\'s terms answered')],
                     caveat='Caesar gives the reply as written at Capua. Cicero says Caesar\'s message reached Pompey at Teanum on 23 January and was accepted on condition that he withdraw his garrisons.',
                     frame=('f_italy', 450)),
                shot('The two legions were not at Capua. They lay in Apulia, and Pompey went to them at Luceria, where he could keep only fourteen cohorts together and did not trust those.',
                     c('daybefore', 'luceria5', 'fourteen', 'doubtful', 'mommsen', 'c113'),
                     [E('MOVE', force='pompey', to='@luceria', start=0, end=0.8), E('LEAVE', force='pompey', start=0.85, end=1), E('NOTE', at='@luceria', text='Fourteen cohorts, of doubtful loyalty')],
                     caveat='Appian says the legions were sent to winter at Capua; Caesar says they wintered in Apulia, and Cicero heard on 5 February that Pompey was at Luceria. The fourteen cohorts are from Pompey\'s own letter of 17 February. Mommsen reckoned the two legions at 7,000 men; no ancient count survives.',
                     frame=('f_italy', 450),
                     advice=('INTEL', 'intel_pompey', 'They were sent into winter quarters at Capua.', 'WRONG'),
                     tally=[('Pompey\'s legions in Italy', '14 cohorts kept together', 'P')]),
                shot('Curio took three cohorts to Iguvium. The praetor Thermus fled, and his five cohorts left him on the road and went home.',
                     c('rp_01', 'thermus5', 'thermus'), ev_iguvium,
                     caveat='Caesar\'s account; he gives no day. The road Thermus took is drawn.'),
                shot('Caesar marched on Auximum. Its council told Attius Varus they would not shut Caesar out; Varus left, and his men deserted him.',
                     c('varus', 'c282'), ev_auximum,
                     caveat='Caesar\'s account: a few of his leading men caught Varus up, and some of Varus\'s soldiers went home while the rest came over.'),
                shot('All Picenum received him gladly, even Cingulum, the town Labienus had built. There the Twelfth legion caught him up.',
                     c('cingulum', 'picenum', 'twelfth', 'summoned'), ev_twelfth,
                     caveat='Caesar says only that the Twelfth overtook him in Picenum; the place is drawn. Warde Fowler notes Stoffel\'s argument that the order to bring the legions up was sent weeks earlier than Caesar says.',
                     advice=('LOGISTICS', 'log_legions', 'You have sent messengers to bring them.', 'BORNE_OUT'),
                     tally=[('Caesar\'s army in Italy', 'two legions', 'C')]),
                shot('At Asculum Lentulus Spinther had ten cohorts. He fled, and most of them left him on the march.',
                     c('spinther10', 'picenum', 'domitius'), ev_asculum,
                     caveat='Caesar\'s account. Vibullius Rufus took over what was left and brought thirteen cohorts in all to Domitius at Corfinium.'),
            ]),
            scene('Corfinium', 'February', 'DAY', ('f_corf', 22), [
                shot('Domitius Ahenobarbus held Corfinium with some thirty cohorts. Caesar came up with two legions and camped close under the wall.',
                     c('domitius', 'dom_letter', 'rp_02'), ev_camp, caveat=cav_corf,
                     tally=[('Domitius at Corfinium', 'some 30 cohorts', 'P')]),
                shot('Antony took five cohorts to Sulmo, seven miles off. Townsmen and garrison threw open the gates, and he was back the same day with seven cohorts more.',
                     c('rp_03'), ev_sulmo,
                     caveat='Caesar\'s account, in the Loeb text; another translation reads the Eighth legion for the Thirteenth, which had not yet arrived.'),
                shot('Three days later the Eighth legion arrived, with twenty-two cohorts of new levies from Gaul. Caesar made a second camp beyond the town and began to wall it in.',
                     c('eighth', 'rp_02'), ev_eighth,
                     caveat='Caesar adds about three hundred horse from the king of Noricum, and puts Curio in charge of the second camp. The road the Eighth came by is drawn.',
                     tally=[('Caesar\'s army in Italy', 'three legions and 22 new cohorts', 'C')]),
                shot('Domitius begged Pompey to come. Pompey answered that Domitius had gone into Corfinium against his advice, and must get out if he could.',
                     c('reply', 'norisk'),
                     [E('NOTE', at='@luceria', text='Pompey: no relief'), E('NOTE', at='@corfinium', text='Corfinium invested')],
                     caveat='Caesar\'s report of the reply. Pompey\'s own letter to Domitius of 17 February says he did not trust his soldiers enough to risk a battle.',
                     frame=('f_relief', 210)),
                shot('The garrison learned that Domitius meant to slip away. They seized him and sent word to Caesar: they would open the gates and give him up alive.',
                     c('seized', 'appian_dom'),
                     [E('NOTE', at='@corfinium', text='Domitius held by his own men'), E('HOLD', force='domitius')],
                     caveat='Caesar\'s account. Appian has the townspeople seize Domitius at the gates as he tried to escape.'),
                shot('At dawn fifty senators, knights and officers stood before Caesar. He let them all go, gave Domitius back six million sesterces, and took the cohorts\' oath to himself.',
                     c('fifty', 'freed', 'oath'), ev_surrender,
                     caveat='Caesar\'s account; he notes that the money was public pay assigned by Pompey.',
                     tally=[('Domitius at Corfinium', 'surrendered; the cohorts sworn to Caesar', 'P')]),
            ]),
            scene('The road to Brundisium', '21 February to early March', 'DAY', ('f_south', 340), [
                shot('He marched for Apulia that same day, the seventh since he came. Pompey had already left Luceria for Canusium and Brundisium, calling in every levy.',
                     c('seven', 'canusium', 'rp_05'), ev_south,
                     caveat='Caesar for the seven days and the route through the Larinates; Cicero for the day: Pompey left Canusium on the morning of 21 February and Caesar left Corfinium that afternoon. The tracks are drawn.'),
                shot('When Caesar reached Brundisium with six legions, the consuls had sailed for Dyrrachium with thirty cohorts. Pompey held the town with twenty, waiting for the ships to come back.',
                     c('six', 'rp_06', 'rp_09'), ev_sail1, caveat=cav_thirty,
                     tally=[('Caesar\'s army in Italy', 'six legions', 'C'), ('Pompey in Brundisium', '20 cohorts', 'P')]),
            ]),
            scene('The harbour', 'March: nine days', 'DAY', ('f_harb', 2.8), [
                shot('Caesar had no ships, so he set out to shut the harbour. From each shore of its narrow mouth he built out a mole; in deeper water he moored rafts thirty feet square, with towers on them.',
                     c('rp_07', 'rp_11'), ev_moles, caveat=cav_harbour),
                shot('Pompey mounted three-storey towers on merchant ships and sent them against the works. They fought every day with slings and arrows.',
                     c('rp_08'), ev_towers, caveat='Caesar\'s account. Where the ships lay is drawn.'),
                shot('On the ninth day, with the work half done, the transports came back from Dyrrachium.',
                     c('rp_09'), ev_return, caveat='Caesar: "nearly half the work" and nine days.'),
            ]),
            scene('The sailing', 'Mid-March, at nightfall', 'DUSK', ('f_harb', 2.8), [
                shot('Pompey blocked the gates, trenched the streets and set sharpened stakes in them. He left archers and slingers on the wall and embarked his cohorts in silence. The townspeople signalled it to Caesar.',
                     c('rp_09', 'rp_10'), ev_embark, caveat='Caesar\'s account; Plutarch tells the same of the trenches and stakes. Where the men embarked is drawn.'),
                shot('At nightfall he sailed. Caesar\'s men went over the wall on ladders and were led round the traps to the harbour, where they took two ships that had fouled the mole.',
                     c('rp_10', 'matius', 'holmes_mar'), ev_sail2, caveat=cav_dates,
                     tally=[('Pompey in Brundisium', 'gone; two ships taken', 'P')]),
                shot('In sixty days, and without bloodshed, Caesar was master of Italy. Pompey had every ship, and Caesar could not follow.',
                     c('sixty', 'rp_11'), [E('NOTE', at='@brundisium', text='Caesar enters Brundisium')],
                     caveat='Sixty days without bloodshed is Plutarch\'s reckoning; Caesar himself records skirmishes on the way. The ships are Caesar\'s own explanation.'),
            ]),
        ]
        result = {'text': 'Caesar was master of Italy in sixty days; Pompey, the consuls and their army had escaped across the Adriatic from Brundisium.', 'claims': c('sixty', 'six', 'matius')}
    else:
        title = 'Out of Italy'
        otherwise = {
            'text': 'History records a different order. Pompey left Rome that evening, ordered every senator to follow him, and went south towards the legions in Apulia. '
                    'He judged that he had not the means to hold the city, and that the war could be carried on more easily from Campania.',
            'claims': c('edict', 'daybefore', 'c202', 'c019'),
        }
        scenes = [
            scene('The city abandoned', '17 and 18 January', 'DUSK', ('f_rome', 210), [
                shot('Pompey proclaimed a state of civil war and ordered every senator to follow him. Late that evening he left Rome for the legions in Apulia.',
                     c('edict', 'daybefore', 'holmes17', 'c020'),
                     [E('MOVE', force='pompey', to='@appia')],
                     caveat='Plutarch for the edict and the hour; Caesar for where he was bound; Holmes (1923) for the date. Appian has him go to take command at Capua. His road is drawn.'),
                shot('Next day the consul Lentulus opened the inner treasury, heard that Caesar\'s cavalry had come, and fled. Marcellus and most of the magistrates went after him, and the money stayed behind.',
                     c('lentulus', 'daybefore', 'money', 'c161'),
                     [E('MOVE', force='senate', to='@capua', via=['@appia']), E('MOVE', force='pompey', to='@teanum', start=0, end=0.7), E('NOTE', at='@rome', text='The treasury left behind')],
                     caveat='Caesar\'s account of the flight; he says no one thought himself safe short of Capua. Cicero wrote on 26 January that the public money had been left for Caesar.'),
                shot('The report was false. Caesar was not marching on Rome: he had one legion, five thousand foot and three hundred horse.',
                     c('force13', 'mommsen_road', 'lentulus'),
                     [E('NOTE', at='@ariminum', text='Caesar: one legion'), E('NOTE', at='@rome', text='The treasury left behind')],
                     caveat='Plutarch calls the report false and gives the numbers, as Appian does. Mommsen notes that Caesar, once in Italy, chose to march against the legions at Luceria and not on Rome.',
                     frame=('f_italy', 450),
                     advice=('INTEL', 'intel_news', 'It says he is marching directly upon Rome with all his forces.', 'WRONG'),
                     tally=[('Caesar\'s army in Italy', 'one legion: 5,000 foot, 300 horse', 'C')]),
                shot('But the towns were gone, as reported. Antony held Arretium with five cohorts, and Pisaurum, Fanum and Ancona had a cohort each.',
                     c('cohorts', 'holmes15'),
                     [E('NOTE', at='@pisaurum', text='One cohort'), E('NOTE', at='@fanum', text='One cohort'), E('NOTE', at='@ancona', text='One cohort'), E('NOTE', at='@arretium', text='Five cohorts')],
                     caveat='Caesar\'s own distribution, which he places after the talks failed; Holmes has the four towns secured by 15 January.',
                     frame=('f_north', 300),
                     advice=('INTEL', 'intel_news', 'Pisaurum, Ancona and Arretium are reported taken, one after another.', 'BORNE_OUT')),
            ]),
            scene('Campania', '23 January to mid-February', 'DAY', ('f_camp', 250), [
                shot('At Teanum on 23 January Caesar\'s terms reached Pompey and the consuls: Pompey to go to his provinces, both to disband. They accepted, if Caesar first gave up the towns he had taken, and nothing came of it.',
                     c('teanum', 'offer', 'c139', 'nodate'),
                     [E('NOTE', at='@teanum', text='23 January: Caesar\'s terms answered')],
                     caveat='Cicero for the day, the place and the answer. Caesar complained that the reply fixed no date for Pompey\'s going and refused a meeting.'),
                shot('The levy failed. In Campania the settlers hung back, and by early February no recruiting officer dared show his face with Caesar so near.',
                     c('levy1', 'levy2'),
                     [E('NOTE', at='@capua', text='The levy fails')],
                     caveat='Cicero\'s letters of 25 January and 8 February.',
                     advice=('OPS', 'ops_senate', 'You thought you could speedily assemble those previously levied, thirty thousand in number.', 'WRONG')),
                shot('Pompey went on to Luceria, to the two legions that had been Caesar\'s. He could keep only fourteen cohorts of them together, and doubted their loyalty.',
                     c('luceria5', 'fourteen', 'doubtful', 'mommsen'),
                     [E('MOVE', force='pompey', to='@luceria', start=0, end=0.8), E('LEAVE', force='pompey', start=0.85, end=1), E('NOTE', at='@luceria', text='Fourteen cohorts, of doubtful loyalty')],
                     caveat='Cicero heard on 5 February that Pompey was at Luceria; the fourteen cohorts are from Pompey\'s own letter to the consuls of 17 February. Mommsen reckoned the two legions at 7,000 men; no ancient count survives.',
                     tally=[('Pompey\'s legions in Italy', '14 cohorts kept together', 'P')]),
            ]),
            scene('Picenum', 'Late January and February', 'DAY', ('f_north', 300), [
                shot('In the north his officers lost their men. Thermus fled Iguvium and his cohorts went home; Varus left Auximum and his deserted him.',
                     c('thermus', 'rp_01', 'varus'),
                     [dict(e) for e in ev_iguvium[:1]] + [E('ROUT', force='thermus', to='@igu_way', start=0.15, end=0.4), E('DESTROY', force='thermus', how='DISPERSED', start=0.4, end=0.55),
                      E('MOVE', force='xiii', to='@aux_camp', via=['@pisaurum', '@fanum', '@ancona'], start=0.2, end=0.75),
                      E('ROUT', force='varus', to='@aux_way', start=0.6, end=0.85), E('DESTROY', force='varus', how='DISPERSED', start=0.85, end=1)],
                     caveat='Caesar\'s account: Curio took Iguvium with three cohorts, and Caesar himself marched on Auximum, whose council would not shut him out. He gives no days.',
                     advice=('LOGISTICS', 'log_army', 'They said his soldiers longed for their homes and would change to your side as soon as they crossed the Alps.', 'WRONG')),
                shot('The Twelfth legion joined Caesar in Picenum. At Asculum Lentulus Spinther fled, and most of his ten cohorts left him on the march.',
                     c('twelfth', 'spinther10', 'picenum', 'domitius'),
                     [E('ENTER', force='xii', **{'from': '@ancona'}, to='@picenum2', start=0, end=0.4), E('MOVE', force='xiii', to='@asc_a', start=0.3, end=0.8), E('MOVE', force='xii', to='@asc_b', start=0.4, end=0.85),
                      E('ROUT', force='spinther', to='@asc_way', start=0.5, end=0.85), E('LOSS', force='spinther', severity='RUINOUS', start=0.6, end=0.85), E('LEAVE', force='spinther', to='@corfinium', start=0.87, end=1)],
                     caveat='Caesar\'s account; where the Twelfth overtook him is not given. Vibullius Rufus took over what was left of Spinther\'s men and brought thirteen cohorts in all to Domitius at Corfinium.',
                     tally=[('Caesar\'s army in Italy', 'two legions', 'C')]),
            ]),
            scene('Corfinium', 'February', 'DAY', ('f_corf', 22), [
                shot('Pompey expected Domitius to bring his cohorts south to Luceria. Domitius stayed in Corfinium with some thirty, and Caesar camped close under its wall.',
                     c('dom_letter', 'domitius', 'rp_02'), ev_camp, caveat=cav_corf,
                     tally=[('Domitius at Corfinium', 'some 30 cohorts', 'P')]),
                shot('Sulmo opened its gates to Antony. Then the Eighth legion came up with twenty-two more cohorts, and Caesar began to wall the town in.',
                     c('rp_03', 'eighth', 'rp_02'),
                     [E('LEAVE', force='antony', start=0, end=0.02), E('ENTER', force='antony', **{'from': '@camp1a'}, to='@sulmo', start=0.03, end=0.35), E('NOTE', at='@sulmo', text='Gates opened: seven cohorts go over'),
                      E('LEAVE', force='antony', to='@camp1a', start=0.4, end=0.6), E('ENTER', force='viii', **{'from': '@corf_n'}, to='@camp2', start=0.45, end=1), E('NOTE', at='@camp2', text='Second camp; earthwork begun')],
                     caveat='Caesar\'s account: Sulmo, seven miles off, had a garrison of seven cohorts, and the Eighth came three days after. Antony had rejoined Caesar from Arretium; no source says when.',
                     tally=[('Caesar\'s army in Italy', 'three legions and 22 new cohorts', 'C')]),
                shot('Domitius called for help. Pompey wrote back that he would not risk a battle with such soldiers, that Domitius had gone in against his advice, and that he must break out if he could.',
                     c('reply', 'norisk', 'fourteen'),
                     [E('NOTE', at='@luceria', text='Pompey: no relief'), E('NOTE', at='@corfinium', text='Corfinium invested')],
                     caveat='Caesar\'s report of the reply, and Pompey\'s own letters to Domitius and to the consuls of 17 February.',
                     frame=('f_relief', 210)),
                shot('He could not. His own soldiers found that he meant to slip away, seized him, and offered Caesar the town.',
                     c('seized', 'reply', 'appian_dom'),
                     [E('NOTE', at='@corfinium', text='Domitius held by his own men'), E('HOLD', force='domitius')],
                     caveat='Caesar\'s account. Appian has the townspeople seize Domitius at the gates as he tried to escape.'),
                shot('Caesar let fifty senators, knights and officers go free, Domitius among them. The cohorts he swore in as his own.',
                     c('fifty', 'freed'), ev_surrender,
                     caveat='Caesar\'s account; he also gave Domitius back six million sesterces of public money.',
                     tally=[('Domitius at Corfinium', 'surrendered; the cohorts sworn to Caesar', 'P')]),
            ]),
            scene('To the sea', '21 February to early March', 'DAY', ('f_south', 340), [
                shot('Pompey left Canusium for Brundisium on the morning of 21 February. Caesar left Corfinium that afternoon.',
                     c('rp_05', 'canusium', 'seven'), ev_south,
                     caveat='Cicero for the day; Caesar for the route, Luceria to Canusium to Brundisium, and his own through the Larinates into Apulia. The tracks are drawn, and when the consuls reached Brundisium is not given.'),
                shot('There were ships at Brundisium. Pompey sent the consuls ahead to Dyrrachium with thirty cohorts, and kept twenty to hold the town until the ships came back.',
                     c('rp_06', 'six', 'rp_09'), ev_sail1, caveat=cav_thirty,
                     tally=[('Pompey in Brundisium', '20 cohorts', 'P'), ('Caesar\'s army in Italy', 'six legions', 'C')]),
            ]),
            scene('The harbour', 'March: nine days', 'DAY', ('f_harb', 2.8), [
                shot('Caesar arrived with six legions and no fleet. From each shore of the harbour\'s narrow mouth he began a mole, and in deeper water a line of anchored rafts with towers.',
                     c('six', 'rp_07', 'rp_11'), ev_moles, caveat=cav_harbour),
                shot('Pompey mounted three-storey towers on merchant ships and fought the works every day with slings and arrows.',
                     c('rp_08'), ev_towers, caveat='Caesar\'s account. Where the ships lay is drawn.'),
                shot('On the ninth day, the moles half built, the transports returned.',
                     c('rp_09'), ev_return, caveat='Caesar: "nearly half the work" and nine days.'),
            ]),
            scene('The crossing', 'Mid-March, at nightfall', 'DUSK', ('f_harb', 2.8), [
                shot('Pompey blocked the gates, trenched the streets and planted sharpened stakes. He left archers and slingers on the wall and embarked the cohorts in silence.',
                     c('rp_09'), ev_embark, caveat='Caesar\'s account; Plutarch tells the same of the trenches and stakes. Where the men embarked is drawn.'),
                shot('At nightfall he weighed anchor. The men on the wall ran down at the signal and were taken off; two ships fouled Caesar\'s mole and were captured.',
                     c('rp_10', 'matius', 'holmes_mar'), ev_sail2, caveat=cav_dates,
                     tally=[('Pompey in Brundisium', 'gone; two ships lost', 'P')]),
                shot('Pompey, the consuls and most of the Senate had abandoned first the city, then Italy, and crossed to Dyrrachium. Caesar had no ships to follow.',
                     c('rp_13', 'rp_11', 'sixty'), [E('NOTE', at='@brundisium', text='Caesar enters Brundisium')],
                     caveat='The first sentence is Velleius\'s summing-up; Caesar says Pompey had collected every ship. Plutarch reckons that Caesar had become master of Italy in sixty days.'),
            ]),
        ]
        result = {'text': 'Pompey gave up Rome and then Italy, and carried the consuls and his army across the Adriatic to Dyrrachium.', 'claims': c('rp_13', 'matius')}

    return {'briefingId': RB if view == 'C' else RM, 'places': PLACES,
            'replay': {'title': title, 'otherwise': otherwise, 'forces': forces, 'ground': ground, 'scenes': scenes, 'result': result}}


if __name__ == '__main__':
    for view, b in (('C', RB), ('P', RM)):
        out = build(view)
        shots = [s for sc in out['replay']['scenes'] for s in sc['shots']]
        words = sum(len(s['text'].split()) for s in shots)
        json.dump(out, open(os.path.join(ROOT, 'research', b, 'replay.json'), 'w'), indent=1, ensure_ascii=False)
        print(f"{b}: {len(out['replay']['scenes'])} scenes, {len(shots)} shots, {words} words, {len(out['replay']['forces'])} forces")
