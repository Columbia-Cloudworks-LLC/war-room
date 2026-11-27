#!/bin/sh
# merge.sh: build both dossiers from the one shared scout set. Refuses to overwrite a dossier.
set -e
cd "$(dirname "$0")/../.."
for id in hiroshima_1945__american nagasaki_1945__american; do
  mkdir -p research/$id/scouts
  cp research/atomic_bombings_1945__common/scouts/*.json research/$id/scouts/
  npm run -s merge:scouts -- $id
  python3 research/atomic_bombings_1945__common/settimeframes.py $id
done
