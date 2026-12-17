# Waterloo replay • batch 1

Start with the French and Anglo-Allied versions of Waterloo. Keep playback read-only. Keep the editor authoritative for changes to battle facts. The same cut should work with silent playback, local synthesis and system speech. No music or recorded voice assets.

## Review

Run npm run dev and append these paths to the local URL. Press Play to watch from the lead-in.

- /?battle=waterloo_1815&faction=french&replay=1&shot=3&u=0.15
- /?battle=waterloo_1815&faction=anglo_allied&replay=1&shot=3&u=0.15

Check the party rounding the west wall at 0.41, the opening at 0.5, entry at 0.66 and the withdrawal by 1. The main line and defenders should stay visible. The party and route are illustrative. They do not add soldiers or change the outcome.

Run npm run build, npm run validate:corpus and node_modules/.bin/tsx scripts/test-replay-score.ts. For quick image review use npm run shoot:replay -- waterloo_1815__french --shot 3 --u 0.66 --size 1366x768 --out tmp/review. Compare the same playhead before and after. Check 390px width and reduced motion. Use a small contact sheet first, then inspect only changed shots at full resolution.

## Where to work

Under src/components/skins/WWIIPlottingRoom/replay, direction.ts contains the shot cues and sentence anchors. Keep choreography in normalized shot time. Use explicit source events and ground marks for positions. breach.ts is the gate example. Keep geometry in metres and use stable seeds for decoration. Landscape and settlement art is illustrative. Never infer control, strength or casualties from artwork.

## Next batches in review order

1. Terrain and scale. Start at shot 0. Compare with the [1816 Craan plan](https://commons.wikimedia.org/wiki/File:PLAN_DU_CHAMP_DE_BATAILLE_DE_WATERLOO_(W.B._CRAAN,_1816).jpg) and [Ferraris map](https://geoportail.wallonie.be/catalogue/b8b9e555-a4d1-49bf-940d-31bbbf7613fc.html). Investigate [Wallonia ground elevation](https://geoportail.wallonie.be/georeferentiel/relief), remove modern alterations and verify use terms before importing data. Connect roads to sites. Keep geography shared by both sides.
2. Infantry depth at shot 5 and concurrent cavalry attacks at shot 14. Derive visual subdivisions from parent forces, preserve arrival times and keep both contacts visible.
3. Farm capture at shot 15 and village fighting at 18–19. Reconstruct damage and smoke on seeking. Test narration rewrites and sound distance.
4. Review the whole battle, measure frame costs, then pilot a second scenario using the same renderers. Scope cues by scenario before adding another battle on the same theater.

Open a separate draft PR for each batch. Leave unrelated research output alone. Do not publish reference video frames.
