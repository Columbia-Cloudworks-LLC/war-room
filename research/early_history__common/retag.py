"""retag.py <briefingId> [--hindsight] <claimId>...: mark claims AT_THE_TIME (default) or HINDSIGHT.
AT_THE_TIME: what the record says was known, said, seen or done up to the decision moment.
HINDSIGHT: everything after it, every laboratory result and every scholar's reading."""
import json,sys
args=[a for a in sys.argv[2:] if a!='--hindsight']; tf='HINDSIGHT' if '--hindsight' in sys.argv else 'AT_THE_TIME'
p=f'research/{sys.argv[1]}/dossier.json'; d=json.load(open(p)); n=0
for c in d['claims']:
    if c['claimId'] in args: c['timeframe']=tf; n+=1
json.dump(d,open(p,'w'),indent=1,ensure_ascii=False); print(n,'claims ->',tf)
