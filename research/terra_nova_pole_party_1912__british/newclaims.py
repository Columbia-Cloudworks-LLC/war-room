"""newclaims.py: add this briefing's own claims (new quotes from the free texts saved in
research/terra_nova_1912__common/texts/) and set the timeframes for the evening of 2 January 1912.
Re-reads and writes the dossier in one step; claims already present (same text) are skipped.
Every quote is checked against the saved text (letters only) before anything is written.
  python3 research/terra_nova_pole_party_1912__british/newclaims.py
"""
import json, re, sys
B = 'terra_nova_pole_party_1912__british'
P = f'research/{B}/dossier.json'
TX = 'research/terra_nova_1912__common/texts/'
SJ, WJ = 'aleph_scotts_last_expedition', 'aleph_worst_journey_world'
AM = 'aleph_south_pole_roald'
FILES = {SJ: TX + 'scott-journals-vol1.txt', WJ: TX + 'worst-journey.txt', AM: TX + 'amundsen-south-pole.txt'}
def letters(s): return re.sub(r'[^a-z0-9]', '', s.lower())
TEXT = {k: letters(open(v, encoding='utf-8', errors='replace').read()) for k, v in FILES.items()}

T, H = 'AT_THE_TIME', 'HINDSIGHT'
def sj(day): return f"Scott's journal, {day}"
NEW = [
 # The evening of 2 January: the camp, the log, the march
 ('SETTING', T, "Scott's journal for 2 January 1912 heads the entry Camp 55, height about 9980, T. -17°, and later in the entry gives T. -11° and the observation 87° 20' 8'' S., 160° 40' 53'' E.",
   [(SJ, "T. -17°. Camp 55. Height about 9980. At lunch my aneroid reading over scale 12,250", sj('Tuesday 2 January 1912')),
    (SJ, "T. -11°: Obs. 87° 20' 8'' S.; 160° 40' 53'' E.; Var. 180°.", sj('Tuesday 2 January 1912'))], dict(lat=-87.3356, lon=160.6814)),
 ('SETTING', T, "Scott's journal for 2 January 1912 says the sky was slightly overcast for the first time since the party left the glacier, with the sun seen through a veil of stratus.",
   [(SJ, "The sky is slightly overcast for the first time since we left the glacier; the sun can be seen already through the veil of stratus, and blue sky round the horizon.", sj('Tuesday 2 January 1912'))], None),
 ('SETTING', T, "Scott's journal for 2 January 1912 says the sastrugi had all been from the S.E. that day, and likewise the wind, which had been pretty light.",
   [(SJ, "The sastrugi have all been from the S.E. to-day, and likewise the wind, which has been pretty light.", sj('Tuesday 2 January 1912'))], None),
 ('SETTING', T, "Scott's journal for 2 January 1912 says the surface became poor towards the end of the afternoon and that the plain seemed to be flattening out.",
   [(SJ, "The latter became poor towards the end of the afternoon. We have not risen much to-day, and the plain seems to be flattening out.", sj('Tuesday 2 January 1912'))], None),
 ('PLOT', T, "Scott's journal for 2 January 1912 says the foot party went off before 8 and marched till 1 and again from 2.35 to 6.30, and that Scott's team started more than half an hour later on each march and caught them easily.",
   [(SJ, "The foot party went off early, before 8, and marched till 1. Again from 2.35 to 6.30. We started more than half an hour later on each march and caught the others easy.", sj('Tuesday 2 January 1912'))], None),
 ('PLOT', T, "Scott's journal for 1 January 1912 says the foot party camped for lunch at 5 1/2 miles and completed 11.3 miles (geo.) by 7.30.",
   [(SJ, "They camped for lunch at 5 1/2 miles and went on easily, completing 11.3 (geo.) by 7.30.", sj('Monday 1 January 1912'))], None),
 ('SETTING', T, "Scott's journal for 1 January 1912 gives T. -14° and says the temperature was steadily falling.",
   [(SJ, "(T. -14°.) The temperature is steadily falling, but it seems to fall with the wind.", sj('Monday 1 January 1912'))], None),
 ('PLOT', T, "Scott's journal for 1 January 1912 says his party had not seen to its ski shoes beforehand, that it took a good half-hour to get them right, and that Wilson especially had trouble.",
   [(SJ, "Very stupidly we had not seen to our ski shoes beforehand, and it took a good half-hour to get them right; Wilson especially had trouble.", sj('Monday 1 January 1912'))], None),
 ('PLOT', T, "Scott's journal for 1 January 1912 says his sledge pulled very easily, rapidly gaining on the foot-haulers.",
   [(SJ, "to our surprise the sledge pulled very easily, and we made fine progress, rapidly gaining on the foot-haulers.", sj('Monday 1 January 1912'))], None),
 # 31 December: the sledges, the tent, the depot
 ('SETTING', T, "Scott's journal for 31 December 1911 says that, except for the seamen, the party sat in a double tent, the inner lining put up for the first time.",
   [(SJ, "Except for the seamen we are all sitting in a double tent--the first time we have put up the inner lining to the tent; it seems to make us much snugger.", sj('Sunday 31 December 1911'))], None),
 ('SETTING', T, "Scott's journal for 31 December 1911 says that at 10 P.M. five of them were turned into their bags in the double tent, as warm as toast.",
   [(SJ, "We had an extra drink of tea and are now turned into our bags in the double tent (five of us) as warm as toast", sj('Sunday 31 December 1911, 10 P.M.'))], None),
 ('PLOT', T, "Scott's journal for 31 December 1911 says at 10 P.M. that the rebuilding was taking longer than he expected but was almost done, and that the 10-feet sledges looked very handy.",
   [(SJ, "The job of rebuilding is taking longer than I expected, but is now almost done. The 10-feet sledges look very handy.", sj('Sunday 31 December 1911, 10 P.M.'))], None),
 ('SETTING', T, "Scott's journal for 31 December 1911 gives the observation 86° 55' 47'' S., 165° 5' 48'' E.",
   [(SJ, "Obs.: 86° 55' 47'' S.; 165° 5' 48'' E.; Var. 175° 40'E.", sj('Sunday 31 December 1911'))], dict(lat=-86.9297, lon=165.0967)),
 ('PLOT', T, "Scott's journal for 31 December 1911 gives T. -10° at Camp 53 and says the party had covered exactly 7 miles (geo.) when it camped by direction at 1.30.",
   [(SJ, "Height about 9126. T. -10°. Camp 53. Corrected Aneroid.", sj('Sunday 31 December 1911')),
    (SJ, "We followed and did not catch them before they camped by direction at 1.30. By this time we had covered exactly 7 miles (geo.)", sj('Sunday 31 December 1911'))], None),
 ('PLOT', T, "Scott's journal for 30 December 1911 calls the day a very trying, tiring march of only 11 miles (geo.), and gives T. -10°.",
   [(SJ, "A very trying, tiring march, and only 11 miles (geo.) covered.", sj('Saturday 30 December 1911')),
    (SJ, "The surface is certainly much worse than it was 50 miles back. (T. -10°.)", sj('Saturday 30 December 1911'))], None),
 ('BELIEF', T, "Scott's journal for 30 December 1911 says the second party dropped astern and that his own party camped at 6.30 and the second party at 7.15.",
   [(SJ, "We came on in the afternoon, the other party still dropping, camped at 6.30--they at 7.15.", sj('Saturday 30 December 1911'))], None),
 ('BELIEF', T, "Scott's journal for 28 December 1911 says that when the teams exchanged sledges the second party came quite easily with Scott's sledge, so the sledge was the cause of the trouble, its structure distorted by bad strapping and bad loading.",
   [(SJ, "we found a terrible drag, the second party coming quite easily with our sledge. So the sledge is the cause of the trouble", sj('Thursday 28 December 1911')),
    (SJ, "The runners ran excellently, but the structure has been distorted by bad strapping, bad loading", sj('Thursday 28 December 1911'))], None),
 ('PLOT', T, "Scott's journal for 27 December 1911 says the party camped at 6.45 having covered 13 1/3 miles (geo.).",
   [(SJ, "Camped at 6.45, having covered 13 1/3 miles (geo.). Steering the party is no light task.", sj('Wednesday 27 December 1911'))], None),
 ('PLOT', T, "Scott's journal for 27 December 1911 says Bowers broke the only hypsometer thermometer, leaving nothing to check the two aneroids.",
   [(SJ, "A very bad accident this morning. Bowers broke the only hypsometer thermometer. We have nothing to check our two aneroids.", sj('Wednesday 27 December 1911'))], None),
 ('CHOICE', T, "Scott's journal for 26 December 1911 says he would be content to keep up an average of 13 miles (geo.) a day.",
   [(SJ, "which accounts for some loss of distance, though I should be content to keep up an average of 13' (geo.).", sj('Tuesday 26 December 1911'))], None),
 ('GROUND_TRUTH', T, "Scott's journal for 25 December 1911 says Lashly went down a crevasse very suddenly, nearly dragging the crew with him, and that Lashly said it was 50 feet deep and 8 feet across.",
   [(SJ, "It appears that Lashly went down very suddenly, nearly dragging the crew with him.", sj('Monday 25 December 1911')),
    (SJ, "Lashly says the crevasse was 50 feet deep and 8 feet across, in form U", sj('Monday 25 December 1911'))], None),
 ('PLOT', T, "Scott's journal for 22 December 1911 says the party made its depot that morning and then said an affecting farewell to the returning party.",
   [(SJ, "We made our depot this morning, then said an affecting farewell to the returning party, who have taken things very well, dear good fellows as they are.", sj('Friday 22 December 1911'))], None),
 ('ADVISOR', T, "Scott's journal for 21 December 1911 says it was an immense relief to him to have Bowers to see to all detail arrangements of the depot sorting.",
   [(SJ, "For me it is an immense relief to have the indefatigable little Bowers to see to all detail arrangements of this sort.", sj('Thursday 21 December 1911'))], None),
 ('GROUND_TRUTH', T, "Scott's journal for 10 December 1911 says Wilson told him alarming news: that Atkinson said Wright was getting played out and Lashly was not so fit as he was owing to the heavy pulling since the blizzard.",
   [(SJ, "Wilson told me some very alarming news concerning it. It appears that Atkinson says that Wright is getting played out and Lashly is not so fit as he was owing to the heavy pulling since the blizzard.", sj('Sunday 10 December 1911'))], None),
 ('GROUND_TRUTH', T, "Scott's journal for 10 December 1911 says he never felt fitter, that P.O. Evans was a tower of strength and Oates and Wilson were doing splendidly.",
   [(SJ, "As for myself, I never felt fitter and my party can easily hold its own. P.O. Evans, of course, is a tower of strength, but Oates and Wilson are doing splendidly also.", sj('Sunday 10 December 1911'))], None),
 ('PLOT', T, "Scott's journal for 11 December 1911 says that by 3 o'clock, clear of the pressure, he camped the dogs and the loads they carried were put on the men's sledges.",
   [(SJ, "by 3 o'clock we were clear of the pressure, and I camped the dogs, discharged our loads, and we put them on our sledges.", sj('Monday 11 December 1911'))], None),
 ('GROUND_TRUTH', T, "Scott's journal for 11 December 1911 says Keohane was the only weak spot, and he only because temporarily snow-blind.",
   [(SJ, "Keohane is the only weak spot, and he only, I think, because blind (temporarily).", sj('Monday 11 December 1911'))], None),
 ('PLOT', T, "Scott's journal for 5 November 1911 says three black dots could be seen to the south of Corner Camp, imagined to be the deserted motor, and on 6 November that on arrival the fears were confirmed.",
   [(SJ, "there are three black dots to the south which we can only imagine are the deserted motor with its loaded sledges.", sj('Sunday 5 November 1911')),
    (SJ, "On arrival at these we found our fears confirmed. A note from Evans stated a recurrence of the old trouble.", sj('Monday 6 November 1911'))], None),
 ('BELIEF', T, "Scott's journal for 22 February 1911 says he never thought Amundsen could have got so many dogs safely to the ice and that Amundsen could start his journey early in the season, impossible with ponies.",
   [(SJ, "I never thought he could have got so many dogs safely to the ice. His plan for running them seems excellent. But above and beyond all he can start his journey early in the season--an impossible condition with ponies.", sj('22 February 1911'))], None),
 ('BELIEF', T, "A letter of October 1911 printed in Scott's journal says that if Amundsen gets to the Pole it must be before Scott, as he is bound to travel fast with dogs and pretty certain to start early.",
   [(SJ, "If he gets to the Pole, it must be before we do, as he is bound to travel fast with dogs and pretty certain to start early.", "Scott's journal, letter of October 1911")], None),
 # The diaries printed by Cherry-Garrard
 ('PLOT', T, "Bowers's diary for 22 December 1911 says the First Returning Party, Atkinson, Cherry-Garrard, Wright and Keohane, took back messages and photo films.",
   [(WJ, "We said good-bye and sent back messages and photo films with the First Returning Party, which consisted of Atch, Cherry, Silas and Keohane.", "Bowers's diary, 22 December 1911")], None),
 ('SETTING', T, "Bowers's diary for 22 December 1911 says the Upper Glacier Depot cairn was marked with two spare 10-feet sledge runners and a large black flag.",
   [(WJ, "We all left the depôt cairn marked with two spare 10-feet sledge runners and a large black flag on one.", "Bowers's diary, 22 December 1911")], None),
 ('BELIEF', T, "Bowers's diary for 27 December 1911 says his team had an awful slog to keep up, that Wilson told him Scott's sledge ran very easily, and that his own was a desperate drag.",
   [(WJ, "There is something the matter with our sledge or our team, as we have an awful slog to keep up with the others. I asked Dr. Bill and he said their sledge ran very easily. Ours is nothing but a desperate drag", "Bowers's diary, 27 December 1911")], None),
 ('SETTING', T, "Bowers's diary for 28 December 1911 says the wind on the plateau blew at all times from the south, never ceasing, and at night formed a deposit of drift round the sledges.",
   [(WJ, "It never ceases, and all night it whistles round the tents, all day it blows in our faces.", "Bowers's diary, 28 December 1911"),
    (WJ, "but always southerly, chiefly accompanied by low drift which at night forms quite a deposit round the sledges.", "Bowers's diary, 28 December 1911")], None),
 ('SETTING', T, "Lashly's diary for 2 January 1912 says the party was over 10,000 feet above sea level, that the food did not get enough heat and the tea was weak, and that water boiled at about 196° F.",
   [(WJ, "We are now over 10,000 feet above sea level. It makes it bad as we don't get enough heat in our food and the tea is not strong enough to run out of the pot.", "Lashly's diary, 2 January 1912"),
    (WJ, "Everything gets cold so quickly, the water boils at about 196° F.", "Lashly's diary, 2 January 1912")], None),
 ('SETTING', T, "Lashly's diary for 1 January 1912 says the party was ahead of Shackleton's dates, past the 87th parallel, with only 180 miles to the Pole.",
   [(WJ, "We are now ahead of Shackleton's dates and have passed the 87th parallel, so it is only 180 miles to the Pole.", "Lashly's diary, 1 January 1912")], None),
 ('PLOT', T, "Cherry-Garrard (1922) lists the returning parties: the two dog teams of Meares and Dimitri turned back from the bottom of the Beardmore Glacier on 11 December 1911, and the First Supporting Party turned back in lat. 85° 15' on 22 December 1911.",
   [(WJ, "Two Dog Teams (Meares and Dimitri) turned back from the bottom of the Beardmore Glacier on December 11, 1911.", "Cherry-Garrard, Worst Journey, 'Returning parties'"),
    (WJ, "First Supporting Party (Atkinson, Cherry-Garrard, Wright, Keohane) turned back in lat. 85° 15´ on December 22, 1911.", "Cherry-Garrard, Worst Journey, 'Returning parties'")], None),
 ('PLOT', T, "Cherry-Garrard (1922) says that on 31 December the 12-feet sledges were turned into 10-feet ones by stripping off the old runners and shipping new 10-feet ones brought for the purpose, a job done by the seamen.",
   [(WJ, "On December 31 the 12-feet sledges were turned into 10-feet ones by stripping off the old scratched runners which had come up the glacier and shipping new 10-feet ones which had been brought for the purpose. This job was done by the seamen", "Cherry-Garrard, Worst Journey, ch. XI")], None),
 ('ADVISOR', T, "Cherry-Garrard (1922) says that on the polar journey Bowers had the meteorological log, sights for position and time, and all the routine work of weights, provisions and depots.",
   [(WJ, "the meteorological log; sights for position as well as rating sights for time; and all the routine work of weights, provisions and depôts.", "Cherry-Garrard, Worst Journey, ch. XI")], None),
 ('GROUND_TRUTH', H, "Cherry-Garrard (1922) writes that what did not appear until after the Last Returning Party had turned homewards was that Scott's own team was getting worn out too, and broke up from the 88th parallel onwards.",
   [(WJ, "What did not appear until after the Last Returning Party had turned homewards was that the first team was getting worn out too.", "Cherry-Garrard, Worst Journey, ch. XI"),
    (WJ, "broke up unexpectedly and in some respects rapidly from the 88th parallel onwards.", "Cherry-Garrard, Worst Journey, ch. XI")], None),
 ('GROUND_TRUTH', H, "Cherry-Garrard (1922) writes that the Last Returning Party came back with the news that Scott must reach the Pole with the greatest ease, which was a false impression.",
   [(WJ, "The Last Returning Party came back with the news that Scott must reach the Pole with the greatest ease. This seemed almost a certainty: and yet it was, as we know now, a false impression.", "Cherry-Garrard, Worst Journey, ch. XI")], None),
 ('GROUND_TRUTH', H, "Amundsen's book says the Japanese expedition landed on the Barrier in the Bay of Whales near the Norwegians' winter quarters, and names those winter quarters Framheim.",
   [(AM, "On January 16 the Japanese expedition arrived at the Bay of Whales, and landed on the Barrier near our winter quarters.", "Amundsen, The South Pole, preface"),
    (AM, "We arrived at \"Framheim,\" our winter quarters, in January, 1912, with two sledges and eleven dogs, all well.", "Amundsen, The South Pole, preface")], None),
]

# Timeframes for the evening of 2 January 1912 (Camp 55): what the tent knew, and what came after.
TO_T = ['c695', 'c700', 'c696', 'c697']           # 17 to 22 December 1911, known to the party
TO_H = ['c020', 'c021', 'c022', 'c023', 'c024', 'c025', 'c026', 'c027', 'c028', 'c029', 'c030', 'c031',
        'c316', 'c403', 'c427', 'c496', 'c653']   # written on 3 January 1912 or later

bad = []
for topic, tf, text, ev, co in NEW:
    for sid, q, loc in ev:
        n = len(q.split())
        if letters(q) not in TEXT[sid]: bad.append(f'not in text: {q[:70]}')
        if not 8 <= n <= 60: bad.append(f'{n} words: {q[:60]}')
if bad: sys.exit('\n'.join(bad))

d = json.load(open(P))
have = {c['text'] for c in d['claims']}
n = max(800, max(int(c['claimId'][1:]) for c in d['claims'] if c['claimId'][1:].isdigit()))
for topic, tf, text, ev, co in NEW:
    if text in have: continue
    n += 1
    c = dict(claimId=f'c{n:03d}', topic=topic, timeframe=tf, text=text,
             evidence=[dict(sourceId=s, quote=q, locator=l) for s, q, l in ev],
             risk='LOW' if topic == 'ADVISOR' else 'HIGH', status='SOURCED')
    if co: c['coordinates'] = co
    d['claims'].append(c); print(c['claimId'], text[:90])
LOW = ['c004', 'c018', 'c283', 'c481', 'c482', 'c802', 'c803', 'c804', 'c810', 'c812', 'c831', 'c832', 'c834', 'c838']  # identities, places, plain descriptions
TO_T += ['c707']  # Bowers's rank, printed in 1913, held on the date
for c in d['claims']:
    if c['claimId'] in LOW: c['risk'] = 'LOW'
    if c['claimId'] in TO_T: c['timeframe'] = T
    if c['claimId'] in TO_H: c['timeframe'] = H
d['decisionMoment'] = ("Captain Scott in his tent at Camp 55 on the polar plateau, by his observation 87° 20' S., on the evening "
                       "of 2 January 1912, after the day's march: eight men in two four-man teams have hauled this far, and one "
                       "party is to turn back. He decides who goes on to the Pole, and how many.")
json.dump(d, open(P, 'w'), indent=1, ensure_ascii=False)
print('dossier', len(d['claims']), 'claims')
