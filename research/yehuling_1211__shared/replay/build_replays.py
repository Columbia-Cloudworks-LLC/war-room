#!/usr/bin/env python3
"""Writes research/yehuling_1211__mongol/replay.json and research/yehuling_1211__jin/replay.json
(with --draft: replay.draft.json in each folder, for review before staging).

One battle, told twice. The telling follows one thread, the Shengwu qinzheng lu and Rashid al-Din
(the Jin army on the ridge, the Khitan's counsel refused, the cauldrons and the two bodies, Ming'an
sent and seized, the fight at Huan'erzui, the pursuit, Husha's army broken at Huihebao), with
Muqali's charge as his Yuan shi biography gives it (dated there to 1212: caveat), then the sequel
as the texts give it (Xuande and Dexing, Jebe at the Juyong pass as the Secret History tells it,
Zhongdu put under alert, the withdrawal). The Jin shi's own telling (Chengyu losing heart, Xuanping,
the magnates refused, the night march, the break at Huihechuan) is the other thread: it is told
last, in three scenes of its own that open "The Jin history tells it differently", with forces of
its own, after the first telling's forces have left the field.

No strengths, no losses in numbers, no clock times, no weather: the sources give none. Every claim
id used here is one of c001 to c457, which are identical in the two dossiers; what differs per side
is the allegiance, `otherwise`, `result`, the advice callouts and the briefing's featureIds.

Coordinates: research/yehuling_1211__common/gazetteer.md. Huan'erzui and Huihebao have no fix of
their own (see the gazetteer); every place not in the gazetteer is a formation or a track placed by
this project beside a gazetteer place, and says so in its `from`.

Run from the repo root:  python3 research/yehuling_1211__shared/replay/build_replays.py [--draft]
then `npm run stage -- <briefingId>` for each (not with --draft).
"""
import json
import sys

GAZ = 'research/yehuling_1211__common/gazetteer.md'
TRACK = 'formation or track only, placed by this project'

# Claims the replay needs that are HIGH and only SOURCED: shared ids, voted on once (in the Mongol
# dossier) and the ballots copied to the Jin one. Until they pass, the replay cannot be staged.
# All seven were voted on in November 2026; c306 was refuted and replaced by a narrower claim, whose id
# differs between the two dossiers.
FEINT = {'mongol': 'c506', 'jin': 'c514'}


def build(side, draft):
    mongol = side == 'mongol'
    bid = f'yehuling_1211__{side}'
    M = 'FRIENDLY' if mongol else 'ENEMY'
    J = 'ENEMY' if mongol else 'FRIENDLY'
    places = {}

    def pl(key, lat, lon, label, frm):
        places[key] = {"lat": lat, "lon": lon, "label": label, "from": frm}
        return '@' + key

    def tr(key, lat, lon, label, beside):
        return pl(key, lat, lon, label, f'{TRACK}, beside {beside}')

    # --- gazetteer places ----------------------------------------------------------------------
    fuzhou = pl('fuzhou', 41.1482, 114.7163, 'Fuzhou', f'{GAZ} (Zhangbei town)')
    yehuling = pl('yehuling', 41.0171, 114.7333, 'Yehuling', f'{GAZ} (approximate to about 10 km along the ridge)')
    shanfang = pl('shanfangbu', 40.9594, 114.7262, 'The pass over the ridge', f'{GAZ} (Shanfangbu: Bretschneider puts the Yehuling five li north of its gate)')
    foot = pl('ridge_foot', 40.8597, 114.7318, 'The foot of the ridge', f'{GAZ} (Wanquan town, a Ming name: used only as a point on the road)')
    xuanping = pl('xuanping', 40.6790, 114.6966, 'Xuanping', f'{GAZ} (Zuowei town; approximate)')
    huihebao = pl('huihebao', 40.68, 114.60, 'Huihebao (approximate)', f'{GAZ} (LOOSE: "west of the Left Guard", zone centre)')
    xuande = pl('xuande', 40.6067, 115.0722, 'Xuande', f'{GAZ} (Xuanhua district centroid; approximate)')
    dexing = pl('dexing', 40.3812, 115.1905, 'Dexing', f'{GAZ} (Zhuolu; approximate)')
    juyong = pl('juyong', 40.2994, 116.0604, 'Juyong pass', f'{GAZ} (Juyongguan; approximate to a few km)')
    zhongdu = pl('zhongdu', 39.9057, 116.3913, 'Zhongdu', f'{GAZ} (Beijing city point: label only, no claim locates the Jin city)')

    # --- formations and tracks -----------------------------------------------------------------
    # The Mongols before Fuzhou, then in two bodies on the north face (Tu Ji's Huan'erzui, claim c387).
    mg1_camp = tr('mg1_camp', 41.125, 114.700, 'First body, before Fuzhou', 'Fuzhou: the Khan was leaving Fuzhou (c175)')
    mg2_camp = tr('mg2_camp', 41.125, 114.735, 'Second body, before Fuzhou', 'Fuzhou: the Khan was leaving Fuzhou (c175)')

    def line(key, lat, lon0, lon1, label, beside):
        """A front along a parallel, from lon0 to lon1 (east to west faces north, west to east faces south)."""
        c = tr(key, lat, round((lon0 + lon1) / 2, 4), label, beside)
        return c, [tr(key + '_a', lat, lon0, label, beside), tr(key + '_b', lat, lon1, label, beside)]

    N_FACE = "the north face of the Yehuling, where Tu Ji puts Huan'erzui (c387)"
    RIDGE = "the Yehuling: the Jin army drawn up north of the ridge (c365)"
    mg1_hz = line('mg1_hz', 41.072, 114.698, 114.726, 'First body, at Huan\'erzui', N_FACE)
    mg2_hz = line('mg2_hz', 41.072, 114.734, 114.762, 'Second body, at Huan\'erzui', N_FACE)
    jh_line = line('jin_horse0', 41.036, 114.760, 114.710, 'Jin horse, on the ridge', RIDGE)
    jf_line = line('jin_foot0', 41.028, 114.770, 114.700, 'Jin foot, on the ridge', RIDGE)
    mq_out = tr('muqali_out', 41.066, 114.712, "Muqali's riders", N_FACE)
    mq_hit = tr('muqali_hit', 41.0395, 114.733, "Muqali's riders, the charge", RIDGE)
    mg1_hit = line('mg1_hit', 41.0395, 114.708, 114.731, 'First body, the charge', RIDGE)
    mg2_hit = line('mg2_hit', 41.0395, 114.738, 114.762, 'Second body, the charge', RIDGE)
    mg1_crest = tr('mg1_crest', 41.005, 114.725, 'First body, over the ridge', 'the Yehuling')
    mg2_crest = tr('mg2_crest', 41.005, 114.745, 'Second body, over the ridge', 'the Yehuling')

    # Husha's army at Huihebao, and the pursuers coming on to it.
    hs_line = line('husha0', 40.684, 114.625, 114.585, "Husha's army, at Huihebao", 'Huihebao (approximate)')
    mg1_hb = line('mg1_hb', 40.708, 114.575, 114.605, 'First body, before Huihebao', 'Huihebao (approximate)')
    mg2_hb = line('mg2_hb', 40.706, 114.612, 114.642, 'Second body, before Huihebao', 'Huihebao (approximate)')
    mq_hb = tr('muqali_hb', 40.712, 114.608, "Muqali's riders, before Huihebao", 'Huihebao (approximate)')
    mg1_hbhit = line('mg1_hbhit', 40.6905, 114.580, 114.605, 'First body, at Huihebao', 'Huihebao (approximate)')
    mg2_hbhit = line('mg2_hbhit', 40.6915, 114.607, 114.630, 'Second body, at Huihebao', 'Huihebao (approximate)')

    # The sequel.
    mg1_xd = tr('mg1_xd', 40.622, 115.048, 'First body, at Xuande', 'Xuande')
    mq_xd = tr('muqali_xd', 40.628, 115.025, "Muqali's riders, at Xuande", 'Xuande')
    mg2_dx = tr('mg2_dx', 40.396, 115.168, 'Second body, at Dexing', 'Dexing')
    jy_post = tr('juyong_post', 40.306, 116.045, 'Jin troops at the pass', 'the Juyong pass')
    SPUR = "the spur of Söndiivu (Xuande) where the Secret History has Jebe turn (c506/c514): no fix, drawn east of Xuande on the road from the pass"
    jb_front = tr('jebe_front', 40.335, 115.985, "Jebe's column, before the pass", 'the Juyong pass')
    jb_mid = tr('jebe_mid', 40.42, 115.62, "Jebe's column, drawing them out", 'the road from the Juyong pass back towards Xuande: track only')
    jy_mid = tr('juyong_mid', 40.40, 115.78, 'Jin troops, following', 'the road from the Juyong pass back towards Xuande: track only')
    jb_spur = tr('jebe_spur', 40.592, 115.165, "Jebe's column, at the spur", SPUR)
    jy_follow = tr('juyong_follow', 40.578, 115.215, 'Jin troops, following', SPUR)
    jb_turn = tr('jebe_turn', 40.581, 115.203, "Jebe's column, turned", SPUR)
    jb_zd = tr('jebe_zhongdu', 40.02, 116.30, "Jebe's column, before Zhongdu", 'Zhongdu')
    north = tr('north', 41.35, 115.25, 'Northwards', 'nothing: a direction only; no source gives the road home')

    # The Jin shi's telling.
    cy_ridge = tr('cy_ridge', 41.024, 114.735, "Chengyu's army, at Yehuling", 'the Yehuling')
    mj_ridge = tr('mj_ridge', 41.062, 114.728, 'The Mongol host, at Yehuling', 'the Yehuling')
    cy_xp = tr('cy_xuanping', 40.688, 114.702, "Chengyu's army, at Xuanping", 'Xuanping')
    cy_south = tr('cy_south', 40.640, 114.712, "Chengyu's army, on the night march", 'Xuanping: the Jin shi says only that he marched south')
    mj_heels = tr('mj_heels', 40.660, 114.706, 'The Mongol host, on his heels', 'Xuanping: the Jin shi says only that he marched south')
    mj_hit = tr('mj_hit', 40.646, 114.711, 'The Mongol host, at the break', 'Xuanping: the Jin shi says only that he marched south')

    # --- forces --------------------------------------------------------------------------------
    feat = {  # the briefing's own plots
        'mongol': {'jin_foot': 'zone_jin', 'mg1': 'zone_ours'},
        'jin': {'jin_foot': 'zone_jin_army', 'mg1': 'zone_mongols'},
    }[side]

    def force(fid, label, alleg, kind, claims, position=None, front=None):
        f = {"forceId": fid, "label": label, "allegiance": alleg, "kind": kind}
        if position: f["position"] = position
        if front: f["front"] = front
        if fid in feat: f["featureId"] = feat[fid]
        f["claims"] = claims
        return f

    forces = [
        force('mg1', 'Mongol horse, first body', M, 'CAVALRY', ['c109', 'c032', 'c175'], position=mg1_camp),
        force('mg2', 'Mongol horse, second body', M, 'CAVALRY', ['c109', 'c032', 'c175'], position=mg2_camp),
        force('muqali', "Muqali's dare-to-die riders", M, 'CAVALRY', ['c006', 'c055', 'c104']),
        force('jin_horse', 'Jin horse (Jiujin)', J, 'CAVALRY', ['c146', 'c175', 'c365'], position=jh_line[0], front=jh_line[1]),
        force('jin_foot', 'Jin foot (Jiujin)', J, 'INFANTRY', ['c146', 'c175', 'c365'], position=jf_line[0], front=jf_line[1]),
        force('husha', "Husha's army", J, 'INFANTRY', ['c175', 'c014'], position=hs_line[0], front=hs_line[1]),
        force('jin_juyong', 'Jin troops at the Juyong pass', J, 'INFANTRY', [FEINT[side], 'c098'], position=jy_post),
        force('jebe', "Jebe's column", M, 'CAVALRY', [FEINT[side], 'c324']),
        force('chengyu', "Chengyu's army, in the Jin shi", J, 'INFANTRY', ['c123', 'c125']),
        force('mg_js', 'The Mongol host, in the Jin shi', M, 'CAVALRY', ['c123', 'c125']),
    ]

    # --- helpers -------------------------------------------------------------------------------
    def t(e, a=None, b=None):
        if a is not None: e["start"] = a
        if b is not None: e["end"] = b
        return e

    def move(f, to, front=None, pace=None, via=None, a=None, b=None):
        e = {"kind": "MOVE", "force": f, "to": to}
        if via: e["via"] = via
        if front: e["front"] = front
        if pace: e["pace"] = pace
        return t(e, a, b)

    def mline(f, ln, pace=None, via=None, a=None, b=None): return move(f, ln[0], ln[1], pace, via, a, b)
    def clash(fs, a=None, b=None): return t({"kind": "CLASH", "forces": fs}, a, b)
    def loss(f, sev, a=None, b=None): return t({"kind": "LOSS", "force": f, "severity": sev}, a, b)
    def rout(f, to, a=None, b=None): return t({"kind": "ROUT", "force": f, "to": to}, a, b)
    def leave(f, to, a=None, b=None): return t({"kind": "LEAVE", "force": f, "to": to}, a, b)
    def hold(f, a=None, b=None): return t({"kind": "HOLD", "force": f}, a, b)
    def note(at, text, a=None): return t({"kind": "NOTE", "at": at, "text": text}, a)
    def tally(label, value, who): return {"label": label, "value": value, "allegiance": who}

    def shot(text, claims, events, caveat=None, advice=None, tallies=None, frame=None):
        s = {"text": text}
        if caveat: s["caveat"] = caveat
        s["claims"] = claims
        if frame: s["frame"] = frame
        s["events"] = events
        if tallies: s["tally"] = tallies
        if advice: s["advice"] = advice
        return s

    A = ADVICE[side]
    scenes = []

    # --- scene 1: Huan'erzui -------------------------------------------------------------------
    scenes.append({"title": "Huan'erzui", "when": "1211, as the Shengwu qinzheng lu has it", "light": "DAY",
                   "frame": {"center": tr('view1', 41.06, 114.732, 'The north face of the ridge', 'camera only'), "spanKm": 13}, "shots": [
        shot("Jiujin would not send his cavalry ahead; he wanted horse and foot to advance together. His great army held the line at Yehuling, with Husha's army behind it in support.",
             ['c146', 'c145', 'c175', 'c365', 'c032', 'c447'],
             [hold('jin_horse'), hold('jin_foot'), note(yehuling, 'Yehuling', 0.3)],
             caveat="The Shengwu qinzheng lu: a Khitan staff officer urged a fast cavalry stroke, since the Mongols had just broken Fuzhou and had their horses at grass; Jiujin called it a dangerous road and said it was wholly safe for horse and foot to advance together. Rashid al-Din has the Jurchen commanders draw up on the hill he calls Hünegen Daban; the Muqali biography puts the Jin army north of Yehuling. Where along the ridge it stood is not recorded: it is drawn at the modern Yehuling, which is approximate to about ten kilometres, and its lines are a reconstruction. No source from the Jin side gives its strength.",
             advice=A.get('strike')),
        shot("When word came, the Mongol army was at its meal. The men poured out the cauldrons, moved off at once, and stood in two bodies to wait for the Jin.",
             ['c109', 'c011', 'c387', 'c175', 'c069'],
             [mline('mg1', mg1_hz, a=0.15), mline('mg2', mg2_hz, a=0.2)],
             caveat="The meal, the cauldrons and the two bodies are Rashid al-Din's, at a place he calls Kuan-jiu; the Shengwu qinzheng lu says the Khan advanced to hold Huan'erzui. That the two are one place is a reading (his Russian translator compares them), not his text. Huan'erzui has no fixed site: Tu Ji takes it for a spur on the north face of the Yehuling, and the two bodies are drawn there, approximately. Neither text says whether the Mongol horses had in fact been out at grass, and no source gives a Mongol strength."),
        shot("Jiujin sent Ming'an, who knew the Khan, to ask why he had taken up arms. Ming'an said what he had been taught, then spurred across and surrendered; the Khan had him bound until the fight was done.",
             ['c012', 'c013', 'c150'],
             [{"kind": "FALL", "name": "Shimo Ming'an", "fate": "CAPTURED", "force": "mg2"}],
             caveat="The Shengwu qinzheng lu. Rashid al-Din tells the same of an emir he calls Min-an, sent by the commander he calls Gyu-gin."),
        shot("Muqali said they were many and the Mongols few, and that unless they fought to the death the Jin would not easily be broken. Then he led the dare-to-die riders in, spurring with levelled lances and a great shout.",
             ['c055', 'c006', 'c290', 'c354', 'c104', 'c003', 'c002', 'c365', 'c034'],
             [{"kind": "ENTER", "force": "muqali", "outOf": "mg1", "to": mq_out, "end": 0.2},
              move('muqali', mq_hit, pace='CHARGE', a=0.2, b=0.75), clash(['muqali', 'jin_horse'], 0.75, 1)],
             caveat="Muqali's words and his charge are his Yuan shi biography's, and that text dates them to 1212, after a siege of Fuzhou; Tu Ji judged the date wrong. The charge is told in the Muqali biography; the Shengwu qinzheng lu and Rashid al-Din, as read here, do not tell it. The Yuan shi annals put a battle at Huan'erzui in the first month of 1212, and one at Huihechuan of Xuanping in the eighth month of 1211. Muqali held the left wing; which body his riders came from is not recorded.",
             tallies=[tally('Jin army, as the Yuan shi texts give it', "called 400,000 (Muqali's biography); 300,000 (the annals)", J),
                      tally('Mongol army', "no figure in the sources read; 'small' (Rashid al-Din)", M)],
             advice=A.get('many')),
        shot("Then the Khan waved all the divisions forward together, and the Jin army broke. Its men and horses were trampled past counting.",
             ['c006', 'c055', 'c293', 'c014'],
             [mline('mg1', mg1_hit, pace='CHARGE', b=0.45), mline('mg2', mg2_hit, pace='CHARGE', b=0.45),
              clash(['mg1', 'mg2', 'muqali', 'jin_horse', 'jin_foot'], 0.45, 0.8),
              loss('jin_horse', 'HEAVY', 0.5, 0.85), loss('jin_foot', 'HEAVY', 0.5, 0.85),
              rout('jin_horse', shanfang, 0.75, 1), rout('jin_foot', shanfang, 0.78, 1)],
             caveat="The divisions waved forward are the Muqali biography's; that the Khan beat Jiujin badly, with men and horses trampled past counting, is the Shengwu qinzheng lu's. The two bodies are drawn charging side by side: no source gives the form of the attack."),
        shot("Few as they were, the Mongols soon broke the armies of the Khitai, the Qara-Khitai and the Jurchen. So many were killed that all the steppes stank.",
             ['c034', 'c307', 'c308'],
             [loss('jin_horse', 'RUINOUS'), loss('jin_foot', 'RUINOUS'),
              move('mg1', mg1_crest, pace='CHARGE', a=0.3), move('mg2', mg2_crest, pace='CHARGE', a=0.3), move('muqali', mg1_crest, pace='CHARGE', a=0.35)],
             caveat="Rashid al-Din, who calls it the battle of Hünegen Daban, still famous among the Mongols in his day, and says the famous men of the Khitai and the Jurchen were destroyed in it. He gives no figure.",
             advice=A.get('few')),
    ]})

    # --- scene 2: the pursuit to Huihebao ------------------------------------------------------
    scenes.append({"title": "Huihebao", "when": "1211, after the fight on the ridge", "light": "DAY",
                   "frame": {"center": tr('view2', 40.82, 114.67, 'The road south from the ridge', 'camera only'), "spanKm": 46}, "shots": [
        shot("The Mongols rode after the fugitives, and the dead lay for a hundred li.",
             ['c006', 'c111', 'c265', 'c002'],
             [leave('jin_horse', huihebao, b=0.75), leave('jin_foot', huihebao, b=0.8),
              mline('mg1', mg1_hb, pace='CHARGE', via=[shanfang, foot]), mline('mg2', mg2_hb, pace='CHARGE', via=[shanfang, foot]),
              move('muqali', mq_hb, pace='CHARGE', via=[shanfang, foot])],
             caveat="A hundred li of dead is the Muqali biography's, which says the Jin were pursued to the Hui river. Rashid al-Din has the Mongols pursue the fugitives until they struck the Jin forward troops at a place he calls Kiu-ke-pu. Which way the pursuit went is not recorded: it is drawn over the ridge on the road Zhou Boqi rode in 1352, towards the Hui river of Xuanping, which the Yuan shi annals name; the tracks are approximate."),
        shot("At Huihebao they broke Husha's army too, and there the Jin's picked troops were all lost.",
             ['c014', 'c294', 'c316', 'c256', 'c300', 'c134'],
             [mline('mg1', mg1_hbhit, pace='CHARGE', b=0.4), mline('mg2', mg2_hbhit, pace='CHARGE', b=0.4),
              clash(['mg1', 'mg2', 'husha'], 0.4, 0.8), loss('husha', 'RUINOUS', 0.5, 0.85),
              t({"kind": "ROUT", "force": "husha"}, 0.8, 1)],
             caveat="The Shengwu qinzheng lu, which gives no figure. Huihebao has no fixed site: the Ming shi puts a Huihebao fort west of the old Xuanping, and the place is drawn as approximate. The Jin shi annals date the defeat at Huihebao to the ninth month, and say the Juyong pass was lost with it. What arms Husha's army had is not recorded: it is drawn as foot only because the chart must draw it as something, and where its survivors went is not recorded either.",
             tallies=[tally('Jin losses', 'the picked troops all lost; no figure (Shengwu qinzheng lu)', J)],
             frame={"center": huihebao, "spanKm": 14},
             advice=A.get('husha')),
        shot("After the fight Ming'an told the Khan he had long meant to come over, and had spoken as he was taught so as not to be suspected. The Khan set him free.",
             ['c013', 'c017', 'c152', 'c014'],
             [leave('husha', tr('husha_away', 40.62, 114.52, "Husha's army, away", 'nothing: a direction only; where the remnant went is not recorded'), 0, 0.7)],
             caveat="The Shengwu qinzheng lu; the Yuan shi biography of Ming'an adds that the Khan gave him Mongol troops to command. Where he was questioned is not recorded. The remnant of Husha's army is taken off the chart here, away from the pursuers: where it went is not recorded.",
             frame={"center": huihebao, "spanKm": 14}),
    ]})

    # --- scene 3: through the passes -----------------------------------------------------------
    PASS = ("This is the Secret History's telling: Jebe found the pass it calls Čabčiyal (de Rachewiltz: the Juyong pass) defended, drew the Jin "
            "back after him, and turned and routed them on reaching the spur of Söndiivu, which de Rachewiltz identifies as Xuande. The Yuan shi annals "
            "say instead that in the ninth month of 1211 the commander of the pass fled, and Jebe went in and reached Zhongdu; the Muqali biography and "
            "the Shengwu qinzheng lu tell of the pass found too strong in 1213. The tracks are approximate, and the spur, which has no fix, is drawn "
            "east of Xuande on the road from the pass.")
    F = FEINT[side]
    scenes.append({"title": "Through the passes", "when": "The ninth month of 1211, by the Yuan shi annals, and after", "light": "DAY",
                   "frame": {"center": tr('view3', 40.2, 115.8, 'From Xuande to Zhongdu', 'camera only'), "spanKm": 140}, "shots": [
        shot("Beyond the ridge the Mongols took Xuande and Dexing.",
             ['c040', 'c098', 'c324'],
             [move('mg1', mg1_xd, b=0.6), move('muqali', mq_xd, b=0.6), move('mg2', mg2_dx, a=0.2),
              note(xuande, 'Xuande taken', 0.5), note(dexing, 'Dexing taken', 0.85)],
             caveat="The Secret History has the Khan take Fuzhou, cross Hünegen Daba'an, where it names no battle, and take Söndiivu, which de Rachewiltz identifies as Xuande; the Yuan shi annals put the taking of Dexing in the ninth month of 1211. Neither text gives the order in which the two fell. Xuande and Dexing are placed at Xuanhua and Zhuolu, approximately."),
        shot("Jebe rode on to the Juyong pass and found it defended, so he turned back to draw the Jin out.",
             [F, 'c098', 'c324', 'c333', 'c334'],
             [{"kind": "ENTER", "force": "jebe", "outOf": "mg1", "to": jb_front, "end": 0.55},
              hold('jin_juyong', 0.4, 0.7), move('jebe', jb_mid, pace='WITHDRAW', a=0.6, b=1)],
             caveat=PASS),
        shot("The Jin came after him, until the valleys and the mountains were covered with them.",
             [F],
             [move('jebe', jb_spur, pace='WITHDRAW', b=0.9), move('jin_juyong', jy_mid, b=0.35), move('jin_juyong', jy_follow, a=0.35, b=1)],
             caveat="The Secret History."),
        shot("At the spur by Xuande he turned, rushed upon them as they came on in wave after wave, and routed them.",
             [F, 'c098'],
             [move('jebe', jb_turn, pace='CHARGE', b=0.35), clash(['jebe', 'jin_juyong'], 0.35, 0.7), loss('jin_juyong', 'HEAVY', 0.45, 0.8),
              rout('jin_juyong', juyong, 0.7, 1)],
             caveat="The Secret History, which calls the place the spur of Söndiivu; where it was is not recorded.",
             frame={"center": tr('view4', 40.59, 115.17, 'The spur by Xuande', 'camera only'), "spanKm": 16}),
        shot("Jebe went through the pass to Zhongdu, and the Jin capital was put under alert.",
             ['c324', 'c134'],
             [leave('jin_juyong', zhongdu, b=0.6), move('jebe', jb_zd, via=[juyong], a=0.05), note(zhongdu, 'Zhongdu under alert', 0.75)],
             caveat="This is a second telling, not the sequel of the Secret History's feint: the Yuan shi annals say that in the ninth month of 1211 the commander of the Juyong pass fled, and Jebe went in and reached Zhongdu; the Jin shi annals say the Mongol van came to Zhongdu and the city was put under alert. No source found locates the Jin city: it is lettered at Beijing."),
        shot("In the end the Jin court sued for terms, with a princess, gold and satin. The Khan agreed, called back the troops attacking the towns, and withdrew.",
             ['c338', 'c335', 'c336', 'c327'],
             [leave('jebe', north, a=0.1), leave('mg1', north, a=0.15), leave('mg2', north, a=0.2), leave('muqali', north, a=0.15)],
             frame={"center": tr('view6', 40.62, 115.55, 'North of the passes', 'camera only'), "spanKm": 150},
             caveat="The Secret History, which runs the war on without a break from the Year of the Sheep to this peace. The Yuan shi annals put the peace in the spring of 1214, with a princess, gold and silk, five hundred boys and girls and three thousand horses, and have a Jin chancellor see the Khan out through the Juyong pass. In 1211 itself, by the Jin shi annals, the Western Capital was abandoned in the eleventh month. The road home is not recorded: the forces are drawn leaving to the north."),
    ]})

    # --- scenes 4 to 6: the Jin shi's telling --------------------------------------------------
    JS_VIEW = tr('view5', 40.87, 114.72, 'From Yehuling to Xuanping', 'camera only')
    scenes.append({"title": "The Jin history's telling", "when": "The eighth month of 1211, as the Jin shi has it", "light": "DAY",
                   "frame": {"center": JS_VIEW, "spanKm": 52}, "shots": [
        shot("The Jin history tells it differently. In the eighth month, it says, the Mongol host reached Yehuling, and Chengyu lost heart, dared not fight, and fell back to Xuanping.",
             ['c123', 'c133', 'c122', 'c205', 'c372', 'c373'],
             [{"kind": "ENTER", "force": "chengyu", "to": cy_ridge, "end": 0.1},
              {"kind": "ENTER", "force": "mg_js", "from": fuzhou, "to": mj_ridge, "start": 0.05, "end": 0.5},
              move('chengyu', cy_xp, pace='WITHDRAW', via=[shanfang, foot], a=0.35, b=1)],
             caveat="The Jin shi biography of Chengyu, whose first name was Husha: Wang Guowei takes him for the Husha of the Shengwu qinzheng lu. The Jin shi annals say the commanders withdrew from Fuzhou and halted at Xuanping. Who the Shengwu qinzheng lu's Jiujin was is disputed: Tu Ji took him for Hushahu; Wang Guowei answered that by the Jin shi the commander of the campaign was Duji Sizhong. The Jin shi's forces are drawn afresh, approximately; the route is the road over the ridge.",
             advice=A.get('fear')),
        shot("At Xuanping the local magnates offered to lead the van with their own men. Chengyu was afraid to use them and asked only for the by-road to Xuande, and they mocked him.",
             ['c124', 'c268', 'c297'],
             [note(xuanping, "The magnates' offer", 0.2)],
             caveat="The Jin shi biography of Chengyu."),
    ]})
    scenes.append({"title": "The night march", "when": "That night, as the Jin shi has it", "light": "NIGHT", "frame": {"center": JS_VIEW, "spanKm": 44}, "shots": [
        shot("That night Chengyu marched south, with the Mongols on his heels.",
             ['c125', 'c298'],
             [move('chengyu', cy_south), move('mg_js', mj_heels, pace='CHARGE', a=0.2)],
             caveat="The Jin shi biography of Chengyu. Where the night march went is not recorded beyond 'south': it is drawn a short way south of Xuanping.",
             frame={"center": xuanping, "spanKm": 16}),
    ]})
    scenes.append({"title": "Huihechuan", "when": "The next day, as the Jin shi has it", "light": "DAY", "frame": {"center": tr('view7', 40.64, 114.92, 'From Xuanping to Xuande', 'camera only'), "spanKm": 38}, "shots": [
        shot("Next day at Huihechuan his army broke utterly, and Chengyu barely escaped into Xuande.",
             ['c298', 'c125', 'c300', 'c002'],
             [move('mg_js', mj_hit, pace='CHARGE', b=0.3), clash(['mg_js', 'chengyu'], 0.3, 0.6), loss('chengyu', 'RUINOUS', 0.4, 0.8),
              rout('chengyu', xuande, 0.6, 1), note(xuande, 'Chengyu escapes', 0.85)],
             caveat="The Jin shi biography of Chengyu calls the place Huihechuan; the Jin shi annals say Huihebao, in the ninth month; the Yuan shi annals give a battle at Huihechuan of Xuanping in the eighth month of 1211. Where it was is not fixed: the break is drawn where the night march is drawn to end."),
        shot("Those who knew judged that the ruin of the Jin was decided in this battle.",
             ['c383', 'c128', 'c384'],
             [note(cy_south, 'Where the army broke')],
             caveat="The Jin shi biography of Chengyu. Its compilers add that after Huihebao Sizhong and Chengyu were so dispirited that they could not recover, and that the ruin of the Jin foretold itself there."),
        shot("Ten years later, crossing Yehuling, the disciple Song Defang pointed to the white bones on the battlefield.",
             ['c263'],
             [note(yehuling, 'White bones, 1221')],
             caveat="The Changchun xiyou ji, the record of the Daoist master Changchun's journey of 1221; Bretschneider (1888) took the field for the battle of 1211.",
             frame={"center": yehuling, "spanKm": 16}),
    ]})

    replay = {"title": "The ridge at Yehuling", "otherwise": OTHERWISE[side], "forces": forces, "scenes": scenes, "result": RESULT[side]}
    out = {"briefingId": bid, "places": places, "replay": replay}
    path = f'research/{bid}/replay{".draft" if draft else ""}.json'
    with open(path, 'w') as fh:
        json.dump(out, fh, indent=2, ensure_ascii=False)
        fh.write('\n')
    n = sum(len(sc['shots']) for sc in scenes)
    words = sum(len(sh['text'].split()) for sc in scenes for sh in sc['shots'])
    used = sorted({c for sc in scenes for sh in sc['shots'] for c in sh['claims']} | {c for f in forces for c in f['claims']}
                  | set(OTHERWISE[side]['claims']) | set(RESULT[side]['claims']))
    print(f'{path}: {len(scenes)} scenes, {n} shots, {len(forces)} forces, {len(places)} places, {words} words, {len(used)} claims')


ADVICE = {
    'mongol': {
        'many': None,
        'few': {"advisorRole": "OPS", "nodeId": "ops_ridge", "said": "They are many, and we are few.", "verdict": "BORNE_OUT"},
        'husha': {"advisorRole": "INTEL", "nodeId": "intel_envoy", "said": "Husha, a participant in the government, comes on behind them with an army in support.", "verdict": "BORNE_OUT"},
        'fear': {"advisorRole": "OPS", "nodeId": "ops_chagan", "said": "In his words, they are not to be feared.", "verdict": "BORNE_OUT"},
    },
    'jin': {
        'strike': {"advisorRole": "INTEL", "nodeId": "intel_grazing", "said": "Strike fast with the cavalry, he says, and fall on them before they look for it.", "verdict": "UNHEEDED"},
        'husha': {"advisorRole": "INTEL", "nodeId": "intel_grazing", "said": "The assistant councillor Husha follows behind with a second army.", "verdict": "BORNE_OUT"},
    },
}

OTHERWISE = {
    'mongol': {
        "text": "History records a different order from the one you gave. The Khan neither went round the ridge nor drew back across the boundary: he attacked, and Muqali led the dare-to-die riders in. Muqali had said that they were many and the Mongols few, and that unless they fought to the death the Jin would not easily be broken.",
        "claims": ["c006", "c055", "c011"]},
    'jin': {
        "text": "History records a different order from the one you gave. Jiujin would not send his cavalry ahead: horse and foot were to go forward together, and he sent Ming'an to the Khan's line. He called the cavalry stroke a dangerous road, and said it was wholly safe for horse and foot to advance together.",
        "claims": ["c145", "c146", "c012"]},
}
RESULT = {
    'mongol': {"text": "On the Shengwu qinzheng lu's telling, the Mongols beat the Jin army and then broke Husha's army at Huihebao, where the Jin's picked troops were all lost.", "claims": ["c014", "c294", "c308"]},
    'jin': {"text": "On the Shengwu qinzheng lu's telling, the Jin army was beaten and Husha's army then broken at Huihebao, where the Jin's picked troops were all lost.", "claims": ["c014", "c294", "c308"]},
}

if __name__ == '__main__':
    draft = '--draft' in sys.argv[1:]
    for side in ('mongol', 'jin'):
        build(side, draft)
