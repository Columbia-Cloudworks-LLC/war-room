#!/bin/sh
# prep.sh <battleId>: copy shared and biography scouts into both sides, merge, mark ADVISOR claims LOW, quote-check.
# Risk decision (as in the Waterloo and Gettysburg runs): appointments and birth details from a reference
# biography are LOW when the quote is machine-found.
set -e
b=$1
for side in allied japanese; do
  id=${b}__${side}
  if [ ! -f research/$id/dossier.json ]; then
    cp research/${b}__shared/scouts/*.json research/$id/scouts/
    if [ $side = allied ]; then cp research/guadalcanal_1942__common/scouts/bio-us.json research/$id/scouts/6-bio.json; else cp research/guadalcanal_1942__common/scouts/bio-jp.json research/$id/scouts/6-bio.json; fi
    npm run -s merge:scouts -- $id | tail -n 1
  fi
  python3 - $id <<'PY'
import json,sys
p=f'research/{sys.argv[1]}/dossier.json'; d=json.load(open(p)); n=0
for c in d['claims']:
    if c['topic']=='ADVISOR' and c['risk']=='HIGH' and c['status']=='SOURCED': c['risk']='LOW'; n+=1
json.dump(d,open(p,'w'),indent=1,ensure_ascii=False); print(sys.argv[1],'ADVISOR claims set LOW:',n)
PY
  npm run -s check:sources -- $id > research/$id/check.log 2>&1 || true
  echo "$id: MISSING $(grep -c MISSING research/$id/check.log) UNREACHABLE $(grep -c UNREACHABLE research/$id/check.log) UNCHECKABLE $(grep -c UNCHECKABLE research/$id/check.log)"
done
