"""cut.py <briefingId> <reason> <claimId>...: mark unused claims CUT (refused if the briefing uses them)."""
import json,sys
b,reason,ids=sys.argv[1],sys.argv[2],sys.argv[3:]
used=set(json.load(open(f'research/{b}/claims-used.json'))) if __import__('os').path.exists(f'research/{b}/claims-used.json') else set()
p=f'research/{b}/dossier.json'; d=json.load(open(p))
for c in d['claims']:
    if c['claimId'] in ids:
        if c['claimId'] in used: sys.exit(f"{c['claimId']} is used by the briefing")
        c['status']='CUT'; c['cutReason']=reason
json.dump(d,open(p,'w'),indent=1,ensure_ascii=False)
