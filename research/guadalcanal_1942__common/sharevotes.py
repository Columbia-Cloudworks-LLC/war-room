"""sharevotes.py <battleId>: copy the Allied dossier's ballots for claims shared with the Japanese dossier
(research/<battle>__shared/allied-to-japanese-ids.json) into the Japanese verify folder under its own claim ids."""
import json,sys,glob,os
b=sys.argv[1]; m=json.load(open(f'research/{b}__shared/allied-to-japanese-ids.json'))
for f in glob.glob(f'research/{b}__allied/verify/batch-*.votes.json'):
    raw=open(f).read(); v=json.loads(raw[raw.index('{'):raw.rindex('}')+1]).get('votes',[])
    out=[dict(x,claimId=m[x['claimId']]) for x in v if x['claimId'] in m]
    if out: json.dump({'votes':out},open(f'research/{b}__japanese/verify/shared-'+os.path.basename(f),'w'),indent=1)
print('shared claims',len(m))
