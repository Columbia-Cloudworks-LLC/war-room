#!/bin/sh
# merge.sh: build the three Terra Nova dossiers from the one shared scout set. Refuses to overwrite a dossier.
set -e
cd "$(dirname "$0")/../.."
for id in terra_nova_buckley_1912__british terra_nova_pole_party_1912__british terra_nova_barrier_1912__british; do
  mkdir -p research/$id/scouts
  cp research/terra_nova_1912__common/scouts/*.json research/$id/scouts/
  npm run -s merge:scouts -- $id
  python3 research/terra_nova_1912__common/settimeframes.py $id
done
