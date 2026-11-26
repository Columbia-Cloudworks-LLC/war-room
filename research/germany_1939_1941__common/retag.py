"""retag.py <briefingId> <claimId>...: mark claims AT_THE_TIME. For facts a scout filed as HINDSIGHT (it found them in an
outcome chapter) that this side demonstrably knew at its decision moment: its own orders, its own officers, where its own beach was."""
import json,sys
p=f'research/{sys.argv[1]}/dossier.json'; d=json.load(open(p))
for c in d['claims']:
    if c['claimId'] in sys.argv[2:]: c['timeframe']='AT_THE_TIME'
json.dump(d,open(p,'w'),indent=1,ensure_ascii=False)
