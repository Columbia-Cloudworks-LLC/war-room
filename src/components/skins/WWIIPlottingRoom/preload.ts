import { useEffect, useState } from 'react';
import type { FactionBriefing } from '../../../types/briefing';
import { BASEMAPS } from './basemaps';
import { loadBackdropCell, loadBackdropLand } from './basemaps/backdrop';
import { loadPlaces } from './basemaps/places';
import { loadTerrain } from './basemaps/terrain';
import { chartsOf } from './replay/cuts';
import { assetUrl } from './staging/ExhibitTray';

/**
 * Everything a briefing will put on the screen, fetched and decoded before it begins, so that no
 * sentence waits on the network or on a large scan being unpacked: the theater's terrain and places,
 * the world backdrop round it, every exhibit, portrait and the flag, and the fonts. The room keeps
 * "Begin the briefing" back until it is done. Narration needs nothing here: it is spoken by the
 * browser as it goes.
 */

/** A file that has not arrived by now no longer holds the briefing up; it loads when it is first shown, as before. */
const GIVE_UP_MS = 30_000;
/** The backdrop is fetched this many frames out from the theater on every side: further than a staged sentence pulls back. */
const REACH = 1.5;
const MAX_CELLS = 48;

/** Decoded images of the briefing on screen, held so the browser keeps them ready; let go when another briefing loads. */
let held: { briefingId: string; images: HTMLImageElement[] } | undefined;

function image(file: string, keep: HTMLImageElement[]): Promise<void> {
  const img = new Image();
  img.decoding = 'async';
  img.src = assetUrl(file);
  keep.push(img);
  // A missing or broken image is the skin's to show as such; it must not stop the briefing.
  return img.decode().catch(() => undefined);
}

async function backdrop(theaterId: FactionBriefing['theaterId']): Promise<void> {
  const land = await loadBackdropLand();
  const base = BASEMAPS[theaterId];
  if (!land || !base) return;
  const { west, east, south, north } = base.bounds;
  const [dx, dy] = [(east - west) * REACH, (north - south) * REACH];
  const keys: string[] = [];
  for (let x = Math.floor((west - dx) / land.cell) * land.cell; x < east + dx && keys.length < MAX_CELLS; x += land.cell) {
    for (let y = Math.floor(Math.max(-89, south - dy) / land.cell) * land.cell; y < Math.min(89, north + dy) && keys.length < MAX_CELLS; y += land.cell) keys.push(`${x}_${y}`);
  }
  await Promise.all(keys.map(loadBackdropCell));
}

function tasksFor(briefing: FactionBriefing): Promise<unknown>[] {
  if (held?.briefingId !== briefing.briefingId) held = { briefingId: briefing.briefingId, images: [] };
  const keep = held.images;
  const files = new Set<string>();
  for (const x of briefing.exhibits ?? []) if (x.image) files.add(x.image.file);
  if (briefing.commander?.portrait) files.add(briefing.commander.portrait.image.file);
  for (const a of briefing.advisors) if (a.portrait) files.add(a.portrait.image.file);
  for (const n of Object.values(briefing.nodes)) if (n.records?.portrait) files.add(n.records.portrait.image.file);
  for (const x of briefing.replay?.people ?? []) if (x.portrait) files.add(x.portrait.image.file);
  if (briefing.flag) files.add(briefing.flag.image.file);
  // Chrome fetches its list of voices only when first asked; ask now so the first report is cast without a wait.
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.getVoices();
  // A polar sheet's shaded relief is images named by its terrain file.
  const shaded = (id: FactionBriefing['theaterId']) => loadTerrain(id).then((t) => Promise.all((t?.shade ?? []).map((s) => image(s.src, keep))));
  return [
    shaded(briefing.theaterId),
    loadPlaces(briefing.theaterId),
    backdrop(briefing.theaterId),
    // A replay played on another chart, or cutting between charts, needs each chart's ground too.
    ...chartsOf(briefing).filter((id) => id !== briefing.theaterId).flatMap((id) => [shaded(id), loadPlaces(id), backdrop(id)]),
    typeof document !== 'undefined' && document.fonts ? document.fonts.ready : Promise.resolve(),
    ...[...files].map((file) => image(file, keep)),
  ];
}

export interface Preload {
  done: number;
  total: number;
  ready: boolean;
}

export function usePreload(briefing: FactionBriefing): Preload {
  const [state, setState] = useState<Preload>({ done: 0, total: 0, ready: false });
  useEffect(() => {
    let live = true;
    const tasks = tasksFor(briefing);
    let done = 0;
    setState({ done, total: tasks.length, ready: false });
    for (const task of tasks) {
      const settle = () => {
        done += 1;
        if (live) setState({ done, total: tasks.length, ready: done === tasks.length });
      };
      void Promise.race([task, new Promise((resolve) => window.setTimeout(resolve, GIVE_UP_MS))]).then(settle, settle);
    }
    return () => {
      live = false;
    };
  }, [briefing]);
  return state;
}
