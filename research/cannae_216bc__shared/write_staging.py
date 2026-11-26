"""Writes research/cannae_216bc__{roman,carthaginian}/staging.json (reconstructions, places, beats).
Run from the repo root, then `npm run stage -- <id>`. Archival exhibits live in each exhibits.json."""
import json, sys

def F(*ids): return dict(focus=list(ids))
def X(eid, *hl): return dict(exhibit=dict(exhibitId=eid, highlight=list(hl)) if hl else dict(exhibitId=eid))
def P(note, *refs): return dict(gesture=dict(kind='POINT', refs=[r if r.startswith('@') else dict(featureId=r) for r in refs], note=note))
def SW(note, a, b): return dict(gesture=dict(kind='SWEEP', refs=[r if r.startswith('@') else dict(featureId=r) for r in (a, b)], note=note))
def C(note, fid, km): return dict(gesture=dict(kind='CIRCLE', refs=[dict(featureId=fid)], radiusKm=km, note=note))
def B(*parts):
    out = {}
    for p in parts: out.update(p)
    return out
PLACES = dict(vultur=dict(lat=40.9506693, lon=15.6356387, label='Mount Vultur'))

def write(side, exhibits, beats, photo_beats):
    bid = f'cannae_216bc__{side}'
    d = json.load(open(f'research/{bid}/dossier.json'))
    claims = {c['claimId']: c for c in d['claims']}
    ex = []
    for e in exhibits:
        cl = e.pop('claims')
        for c in cl: assert claims[c]['timeframe'] == 'AT_THE_TIME' and claims[c]['status'] != 'CUT', (bid, c)
        e['sourceIds'] = sorted({v['sourceId'] for c in cl for v in claims[c]['evidence'] if not v['sourceId'].startswith('extra_')})
        e['caption'] = e['caption'][0].upper() + e['caption'][1:]
        ex.append(dict(e, kind='DOCUMENT', provenance='RECONSTRUCTION'))
    for node, idx, patch in photo_beats: beats[node][idx] = B(beats[node][idx], patch)
    json.dump(dict(briefingId=bid, places=PLACES, exhibits=ex, beats=beats), open(f'research/{bid}/staging.json', 'w'), indent=1, ensure_ascii=False)
    print(bid, {k: len(v) for k, v in beats.items()})

REC = ""
ROMAN_EX = [
  dict(exhibitId='doc_aemilius_case', title="The case Aemilius makes", claims=['s07', 's08', 's09', 's10'],
       caption=REC + "the consul's argument and the placing of the camps, in the words of Paton's translation of Polybius (3.110-112).",
       sketch=dict(form='NOTE', heading='Aemilius on the ground', lines=[
         "The district round: “flat and treeless”",
         "The enemy “superior in cavalry”",
         "Advice: lure them on “into a country where the battle would be decided rather by the infantry”",
         "“two-thirds” of the army “on the bank of the river Aufidus”",
         "The rest “on the farther side of the river, to the east of the ford”",
         "Hannibal's entrenchments “by the same bank of the river with the larger camp”",
         "Yesterday Hannibal drew up “along the river”; Aemilius “kept quiet”",
       ])),
  dict(exhibitId='doc_roman_line', title='The Roman line of battle', claims=['s13', 's14', 's30'],
       caption=REC + "the order of battle as Polybius (3.113-114, 3.117) and Livy (22.45) give it. Polybius names Atilius with Servilius in the centre; Livy says Atilius had gone home.",
       sketch=dict(form='TABLE', columns=['Place', 'Troops', 'Command'], rows=[
         ['Right wing, close to the river', 'Roman cavalry', 'Aemilius'],
         ['Centre', 'The foot: maniples closer together, each many times deeper than its front', 'Servilius'],
         ['Left wing', 'Cavalry of the allies', 'Terentius'],
         ["Left in Aemilius's camp", 'Ten thousand foot, to take the enemy baggage', ''],
       ])),
  dict(exhibitId='doc_roman_strength', title='The strength of the army', claims=['s03', 's04'],
       caption=REC + "the figures are those of Polybius (3.107, 3.113). Livy says his authorities vary so much that he would hardly venture to assert anything as positively certain.",
       sketch=dict(form='NOTE', heading='The army (Polybius)', lines=[
         "Eight legions, “a thing which had never been done before”, each “about five thousand men apart from the allies”",
         "“about eighty thousand foot”",
         "“rather more than six thousand horse”",
       ])),
  dict(exhibitId='doc_enemy', title='What is known of the enemy', claims=['r06', 'r07', 'r08'],
       caption=REC + "the Roman view of Hannibal, in the words of Polybius (3.106, 3.109) and Livy (22.41, 22.43).",
       sketch=dict(form='NOTE', heading='The enemy', lines=[
         "Orders to Servilius: “on no account to risk a general engagement”",
         "Skirmish “to train the lads and give them confidence for a general battle”",
         "Late reverses: “newly raised and quite untrained levies”",
         "“for two years now you have been fighting with them nearly every day”",
         "“by more than two to one”",
         "Aemilius checked the pursuit: “he feared an ambuscade”",
         "Hannibal's camp left with camp-fires lit and “a few tents” in plain sight",
       ])),
  dict(exhibitId='doc_senate', title='Supply and the Senate', claims=['r09', 'r10', 's01', 's02', 's10'],
       caption=REC + "the loss of the stores and the Senate's decision as Polybius tells them (3.107-108, 3.112), and the advice Livy gives to Fabius (22.39).",
       sketch=dict(form='NOTE', heading='Supply and orders', lines=[
         "Cannae citadel: “the corn and other supplies from the country round Canusium”, now Hannibal's",
         "To Rome: near the enemy “they would not be able to escape a battle”; the country pillaged; the allies uncertain",
         "“The Senate decided to give the enemy battle”",
         "Aemilius: “to decide the issue, when the time came, bravely and worthily of his country”",
         "Fabius, in Livy: “if we sit still we shall get the better of a man who is growing weaker day by day”",
         "Aemilius: the Carthaginians “would soon have to shift their camp in order to obtain supplies”",
       ])),
]
A, L, S, E, N = 'doc_aemilius_case', 'doc_roman_line', 'doc_roman_strength', 'doc_enemy', 'doc_senate'
def T(note, fid): return dict(gesture=dict(kind='TRACE', refs=[dict(featureId=fid)], note=note))
LINE = ('front_roman_cav', 'front_roman_inf', 'front_allied_cav')
ROMAN_BEATS = dict(
  ops_ground=[B(F('camp_large')), B(F('camp_large'), C('flat and treeless', 'site_cannae', 4), X(A, 0, 1)), B(F('camp_large', 'camp_hannibal'), X(A, 0, 1)), B(F('camp_large'), X(A, 2)),
              B(F('camp_large'), X(A)), B(F('camp_large'), P('two thirds of the army', 'camp_large'), X(A, 3)),
              B(F('camp_small'), P('beyond the river, east of the ford', 'camp_small'), X(A, 4)), B(F('camp_hannibal'), P('by this same bank', 'camp_hannibal'), X(A, 5)),
              B(F('camp_hannibal'), X(A, 6)), B(F('camp_hannibal'), X(A, 6)), B(F('camp_large', 'camp_small'), X(A, 6)), B(F('camp_hannibal'), X(A, 6))],
  ops_line=[B(F(*LINE), X(L)), B(F('camp_large', 'camp_small'), T('cross and form at once', 'route_crossing'), X(L)), B(F('front_roman_cav'), X(L, 0)), B(F('front_roman_inf'), X(L, 1)),
            B(F('front_roman_inf'), X(L, 1)), B(F('front_allied_cav'), X(L, 2)), B(F('front_roman_inf'), X(L, 1)), B(F('front_roman_inf'), X(S, 0)), B(F(*LINE), X(S, 1, 2)),
            B(F('camp_large'), X(L, 3)), B(F('camp_large', 'camp_hannibal'), SW('to take all his baggage', 'camp_large', 'camp_hannibal'), X(L, 3))],
  intel_enemy=[B(F('camp_hannibal')), B(F('camp_large'), X(E, 0, 1)), B(F('camp_large'), X(E, 2)), B(F('camp_large'), X(E, 3)), B(F('camp_hannibal'), X(E, 4)), B(F('camp_hannibal'), X(E)),
               B(F('camp_large'), X(E, 5)), B(F('camp_large'), X(E, 5)), B(F('camp_large'), X(E, 6)), B(F('site_cannae'), P('the citadel taken', 'site_cannae'))],
  intel_numidians=[B(F('camp_small')), B(F('camp_small'), P('this bank not held by the enemy', 'camp_small')), B(F('camp_small', 'camp_hannibal'), SW('Numidians at the water-bearers', 'camp_hannibal', 'camp_small')),
                   B(F('camp_small'), P('up to the palisade', 'camp_small')), B(F('camp_small')), B(F('camp_large')), B(F('camp_large'))],
  log_supply=[B(F('site_canusium')), B(F('site_cannae'), P('the citadel seized', 'site_cannae')), B(F('site_cannae', 'site_canusium'), SW('corn and supplies', 'site_canusium', 'site_cannae'), X(N, 0)),
              B(F('site_cannae'), X(N, 0)), B(F('camp_large'), X(N, 1)), B(F('camp_large'), X(N, 1)), B(F('camp_large'), X(N, 2)), B(F('camp_large'), X(N, 3)), B(F('camp_large'), X(N)),
              B(F('camp_large'), X(N, 4)), B(F('camp_large'), X(N, 4)), B(F('camp_hannibal'), X(N, 5))],
)

CARTH_EX = [
  dict(exhibitId='doc_roman_seen', title='The Roman line, as it forms', claims=['s13'],
       caption=REC + "the Roman order as Polybius (3.113) and Livy (22.45) describe it.",
       sketch=dict(form='TABLE', columns=['Place', 'Troops'], rows=[
         ['Their right, close to the river', 'Roman cavalry'],
         ['Centre', 'The foot: maniples closer together, each many times deeper than its front'],
         ['Their extreme left', 'Cavalry of the allies'],
       ])),
  dict(exhibitId='doc_gisco', title='The number of the enemy', claims=['k03', 'k04'],
       caption=REC + "the exchange with Gisco as Plutarch tells it (Fabius 15), in Perrin's translation.",
       sketch=dict(form='NOTE', heading='Before the battle (Plutarch)', lines=[
         "The Roman army: “more than double their own”",
         "Gisco: “the number of the enemy amazed him”",
         "Hannibal: “in all this multitude there is no one who is called Gisco”",
       ])),
  dict(exhibitId='doc_punic_line', title="Hannibal's line of battle", claims=['s16', 's17', 's18', 's19'],
       caption=REC + "the order of battle as Polybius (3.113-114) and Livy (22.46) give it. Polybius names Hanno on the right wing and Livy Maharbal, so no name is entered there.",
       sketch=dict(form='TABLE', columns=['Place', 'Troops', 'Command'], rows=[
         ['Left, close to the river', 'Spanish and Celtic horse', 'Hasdrubal'],
         ['Next', 'Half the heavy-armed Africans, armed in the Roman fashion', ''],
         ['Centre, advanced in a crescent', 'Spanish and Celtic infantry', 'Hannibal and Mago'],
         ['Next', 'The other half of the Africans', ''],
         ['Right wing', 'Numidian horse', ''],
       ])),
  dict(exhibitId='doc_punic_strength', title='The strength of the army', claims=['s05'],
       caption=REC + "the figures are those of Polybius (3.114); Livy (22.46) gives 40,000 infantry and 10,000 cavalry.",
       sketch=dict(form='NOTE', heading='The army (Polybius)', lines=[
         "Cavalry: “about ten thousand”",
         "Infantry, “including the Celts, did not much exceed forty thousand”",
       ])),
  dict(exhibitId='doc_address', title="Hannibal's address to the army", claims=['k05'],
       caption=REC + "phrases from the speech Polybius gives Hannibal before the battle (3.111), in Paton's translation.",
       sketch=dict(form='NOTE', heading='To the army (Polybius)', lines=[
         "“to fight the decisive battle on such ground”",
         "“greatly superior as they were to the enemy in cavalry”",
         "“beaten the Romans consecutively in three great battles”",
         "“compelling them to fight, a thing they can no longer avoid”",
       ])),
  dict(exhibitId='doc_supply', title='Corn, pay and the enemy camp', claims=['k07', 'k11', 'k12', 's01', 's10', 's11', 's22'],
       caption=REC + "the supply of the army and the state of the Roman camp as Polybius (3.107, 3.112) and Livy (22.40-45) tell them.",
       sketch=dict(form='NOTE', heading='Supply', lines=[
         "Out of the camp near Geronium only when the year's crops could supply the army",
         "Before the move: nothing left to seize, the corn stored in the cities",
         "Before the move: the men “demanded their arrears of pay”; complaints of starvation",
         "Cannae citadel: the Romans' “corn and other supplies from the country round Canusium”",
         "The Roman camp, as known before the move: “differences and quarrels between the commanders”; “two-thirds of the army consisted of recruits”",
         "Yesterday: no one came out; the Numidians sent against the water-bearers of the lesser camp",
       ])),
]
RS, G, PL, PS, AD, SU = 'doc_roman_seen', 'doc_gisco', 'doc_punic_line', 'doc_punic_strength', 'doc_address', 'doc_supply'
PUNIC = ('front_punic_cav', 'front_punic_inf', 'front_numidians')
CARTH_BEATS = dict(
  ops_crossing=[B(F('route_crossing')), B(F('camp_large', 'camp_small')), B(F(*LINE), T('the larger camp crosses and forms at once', 'route_crossing'), X(RS)), B(F('front_roman_cav'), X(RS, 0)),
                B(F('front_roman_inf'), X(RS, 1)), B(F('front_allied_cav'), X(RS, 2)), B(F(*LINE), X(G, 0)), B(F(*LINE), X(G, 0)), B(F(*LINE), X(G, 1)), B(F(*LINE), X(G, 2)),
                B(F('front_punic_inf'), P('in front of where our line will form', 'front_punic_inf'))],
  ops_line=[B(F(*PUNIC), X(PL)), B(F('front_punic_cav'), X(PL, 0)), B(F('front_punic_inf'), X(PL, 1)), B(F('front_punic_inf'), X(PL, 2, 3)), B(F('front_numidians'), X(PL, 4)),
            B(F('front_punic_inf'), X(PL, 2)), B(F('front_punic_inf'), X(PL, 1, 3)), B(F('front_punic_inf'), X(PL, 1, 3)), B(F('front_punic_inf'), X(PL, 2)), B(F('front_punic_inf'), X(PL, 1, 2, 3)),
            B(F(*PUNIC), X(PS, 0, 1))],
  ops_ground=[B(F('camp_hannibal')), B(F('camp_hannibal'), X(AD, 0, 1)), B(F('camp_hannibal'), X(AD, 2)), B(F('camp_hannibal'), X(AD, 3)), B(C('ground for cavalry', 'site_cannae', 4)),
              B(F('front_roman_inf', 'front_punic_inf'), P('Romans face south, we face north', 'front_roman_inf', 'front_punic_inf')),
              B(F('site_cannae'), SW('the wind from Mount Vultur', '@vultur', 'site_cannae')), B(F('site_cannae'), P('whence the wind blows', '@vultur'))],
  ops_supply=[B(F('camp_hannibal')), B(F('camp_hannibal'), X(SU, 0)), B(F('camp_hannibal'), X(SU, 1)), B(F('camp_hannibal'), X(SU, 1)), B(F('camp_hannibal'), X(SU, 2)),
              B(F('site_cannae', 'site_canusium'), SW('corn and supplies', 'site_canusium', 'site_cannae'), X(SU, 3)), B(F('site_cannae'), X(SU)), B(F('camp_large'), X(SU, 4)), B(F('camp_large', 'camp_small'), X(SU, 4)),
              B(F('camp_hannibal'), X(SU, 5)), B(F('camp_small'), SW('to the palisade', 'camp_hannibal', 'camp_small'), X(SU, 5))],
)
# (node, sentence index, patch): archival photographs, once research/<id>/exhibits.json holds them
ROMAN_PHOTOS = [('intel_numidians', 0, X('photo_ofanto_park')), ('intel_numidians', 1, X('photo_ofanto_park')), ('intel_numidians', 2, X('photo_ofanto_park')), ('log_supply', 0, X('photo_ofanto_canosa'))]
CARTH_PHOTOS = [('ops_crossing', 0, X('photo_ofanto_park')), ('ops_crossing', 1, X('photo_ofanto_park')), ('ops_ground', 6, X('photo_monte_vulture')), ('ops_ground', 7, X('photo_monte_vulture')), ('ops_supply', 0, X('photo_ofanto_canosa'))]
if __name__ == '__main__':
    write('roman', ROMAN_EX, ROMAN_BEATS, ROMAN_PHOTOS)
    write('carthaginian', CARTH_EX, CARTH_BEATS, CARTH_PHOTOS)
