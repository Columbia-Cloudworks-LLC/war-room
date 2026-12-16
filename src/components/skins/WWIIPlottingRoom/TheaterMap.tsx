import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Allegiance, Exhibit, FactionBriefing, GeoPoint, MapFeature, MapState, PlotConfidence, TheaterId, WeatherKind, WeatherPicture } from '../../../types/briefing';
import { gestureChain, gestureRefs, namedPlaces, resolveRef, type Stage } from '../../../lib/staging';
import type { DockInset } from '../../dock';
import { BASEMAPS } from './basemaps';
import { distanceKm, edgePointer, lerp, lerpGeo, TRUTH_LABEL, type TruthEntry } from './groundTruth';
import { createProjection, graticuleFor, formatCoord, type View } from './projection';
import { OVERLAY_LABEL, ROLE_META } from './roles';
import { assetUrl, ExhibitTray } from './staging/ExhibitTray';
import { ChartFurniture, FURNITURE, locatorUseful } from './staging/Furniture';
import { GestureMark } from './staging/Gestures';
import { HerdCloud, useScatter } from './Herd';
import { free, inside, labelSpots, offLimits, pencilSpots, symbolBox, textBox, textWidth, turnedBox, type Box, type LabelAt } from './labels';
import { landCoverage, useBackdrop } from './staging/Backdrop';
import { Ground } from './staging/Ground';
import { lineNames, PlaceMark, usePlaces, useTerrain, type LineName } from './staging/TerrainLayer';
import { ShoreMark, WorkGlyph, workKeys, WorkMark } from './staging/Works';
import type { PlaceKind } from './basemaps/types';
import { useCamera, useEased } from './useCamera';
import { WEATHER_WORD, WeatherLayer, WeatherRamp } from './Weather';

interface Props {
  theaterId: TheaterId;
  nodeId: string;
  mapState: MapState;
  features: MapFeature[];
  /** Debrief only: what to correct, and how far the reveal has run (0 believed, 1 actual). */
  truth?: { entries: TruthEntry[]; t: number; /** What the corrected chart is called (a legend's is not "as it was"). */ revealedLabel?: string };
  /** 'modifier' when the map sits inside a scrolling page: the wheel zooms only with Ctrl or ⌘. */
  scrollZoom?: 'always' | 'modifier';
  /**
   * Briefing only: what the advisor is showing for the sentence being spoken.
   * `mapState` should then be the stage's own (framed and pointed for the beat).
   */
  staging?: { briefing: FactionBriefing; stage: Stage; guided?: boolean; pause(): void };
  selectedId?: string;
  onSelect?(feature: MapFeature): void;
  onTogglePanel?(): void;
  mapOnly?: boolean;
  /**
   * Before the briefing begins: the chart rests on the whole theater frame, clear of what a docked
   * panel covers (as the scenario chart left it), with no pointer and no controls. When it is dropped
   * the camera flies on to `mapState`.
   */
  opening?: DockInset;
  /** What the party plotted as ENEMY is called, when the chart is shown without its staging (the debrief). */
  otherSide?: string;
}

const NODE_FLIGHT_MS = 1700;
const BEAT_FLIGHT_MS = 1100;

/**
 * The beat's frame, widened if need be: whatever the sentence points at or is
 * about must be on the chart, clear of the edges and of the exhibit tray.
 */
function fitToStage(mapState: MapState, beat: Stage['beat'], features: readonly MapFeature[], proj: ReturnType<typeof createProjection>, w: number, h: number): MapState {
  if (w < 120 || h < 120) return mapState;
  // Frame the same nearby plots on tall and wide screens. A point just
  // outside the short edge is often the subject of the report.
  const original = proj.view({ ...mapState.center, zoom: mapState.zoom }, w, h);
  const span = Math.max(w, h) * 0.78;
  const overview = () => [mapState.crosshairTarget, ...features.flatMap(f => {
    if (!f.position || (f.overlays.length && !f.overlays.includes(mapState.overlayType))) return [];
    const [x, y] = proj.screen(f.position, original);
    return Math.abs(x - w / 2) < span && Math.abs(y - h / 2) < span ? [f.position] : [];
  })];
  const refs = [...gestureRefs(beat?.gesture), ...(beat?.focus ?? []).map(featureId => ({ featureId }))];
  const points = beat ? refs.flatMap(r => resolveRef(r, features)?.points ?? []) : overview();
  if (points.length === 0) return mapState;
  // Word that reached a place from a sender nobody names: keep what the node has plotted in view too, so the distance is felt.
  if (gestureChain(beat?.gesture).some((g) => g.kind === 'SIGNAL' && g.refs.length === 1))
    for (const f of features) if (f.position && (f.overlays.length === 0 || f.overlays.includes(mapState.overlayType))) points.push(f.position);
  const mx = Math.min(108, w * (beat ? 0.22 : 0.16));
  const my = Math.min(100, h * 0.23);
  const xy = points.map(p => proj.screen(p, original));
  const xs = xy.map(p => p[0]);
  const ys = xy.map(p => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  if (x0 >= mx && x1 <= w - mx && y0 >= my && y1 <= h - my) return mapState;
  const shrink = Math.min(1, (w - mx * 2) / Math.max(1, x1 - x0), (h - my * 2) / Math.max(1, y1 - y0));
  // Distant outliers shouldn't pull an overview away from its authored scale.
  if (!beat && shrink < 0.38) return mapState;
  return { ...mapState, center: proj.unproject((x0 + x1) / 2, (y0 + y1) / 2, original), zoom: mapState.zoom * shrink };
}
/** Half the width of the ring the pencil draws round a place, with a little air. */
const RING = 25;

/** Corners of a georeferenced image, as a lon/lat box. */
function imageBounds(x: Exhibit) {
  const g = x.georeference!;
  const { width: w, height: h } = x.image!;
  const corners = [[0, 0], [w, 0], [0, h], [w, h]].map(([px, py]) => ({ lon: g.lon[0] * px! + g.lon[1] * py! + g.lon[2], lat: g.lat[0] * px! + g.lat[1] * py! + g.lat[2] }));
  const lons = corners.map((c) => c.lon);
  const lats = corners.map((c) => c.lat);
  return { west: Math.min(...lons), east: Math.max(...lons), south: Math.min(...lats), north: Math.max(...lats) };
}

const COLOR: Record<Allegiance, string> = {
  FRIENDLY: 'var(--color-friendly)',
  ENEMY: 'var(--color-enemy)',
  NOTIONAL: 'var(--color-notional)',
  NEUTRAL: 'var(--color-neutral)',
};
const DASH: Record<PlotConfidence, string | undefined> = { CONFIRMED: undefined, PROBABLE: '7 4', SUSPECTED: '2 4' };
const HALO = { paintOrder: 'stroke', stroke: 'var(--color-sea)', strokeWidth: 3, strokeLinejoin: 'round' } as const;
/** Over a period map the sheet's own ink runs under every label: a plot's name is cut out of it with a heavier, darker edge. */
const ON_SHEET = { paintOrder: 'stroke', stroke: 'var(--color-ink)', strokeWidth: 5.5, strokeLinejoin: 'round' } as const;
const CONFIDENCE_WORD: Record<PlotConfidence, string> = { CONFIRMED: 'located', PROBABLE: 'probable', SUSPECTED: 'unconfirmed' };

export function TheaterMap({ theaterId, nodeId, mapState, features, truth, scrollZoom = 'always', staging, opening, otherSide, selectedId, onSelect, onTogglePanel, mapOnly }: Props) {
  const base = BASEMAPS[theaterId];
  const proj = useMemo(() => createProjection(base), [base]);
  const wrap = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1000, h: 640 });
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setSize({ w: Math.max(1, entry.contentRect.width), h: Math.max(1, entry.contentRect.height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const beat = staging?.stage.beat;
  const role = staging?.briefing.nodes[nodeId]?.advisorRole;
  // A sentence that says a herd broke up plays the break-up once, then holds it.
  const scatterRef = beat?.gesture?.kind === 'SCATTER' ? beat.gesture.refs[0] : undefined;
  const scattering = scatterRef && 'featureId' in scatterRef ? scatterRef.featureId : undefined;
  const scatterT = useScatter(scattering, beat);
  const exhibits = staging?.briefing.exhibits;
  // The exhibit tray covers the right of the chart, so the chart's optical centre moves left to stay clear of it.
  const exhibit = useMemo(() => {
    const x = beat?.exhibit && exhibits?.find((e) => e.exhibitId === beat.exhibit!.exhibitId);
    return x ? { exhibit: x, highlight: beat.exhibit!.highlight } : undefined;
  }, [beat, exhibits]);
  const [paperOpen, setPaperOpen] = useState(false);
  useEffect(() => setPaperOpen(false), [nodeId, staging?.guided, exhibit?.exhibit.exhibitId]);
  const shownExhibit = !selectedId && paperOpen ? exhibit : undefined;
  const wide = shownExhibit?.exhibit.sketch?.form === 'TABLE';
  const trayWidth = Math.round(Math.min(size.w * (wide ? 0.46 : 0.34), wide ? 470 : 340));
  const separateExhibit = size.w < 640 || size.h < 400;
  const padTarget = shownExhibit && !separateExhibit ? trayWidth + 32 : 0;
  const pad = useEased(padTarget);

  // A new node flies the camera across the theater; a new sentence only shifts it.
  const target = useMemo(() => {
    const fit = !staging ? mapState : fitToStage(mapState, staging?.stage.beat, features, proj, size.w - padTarget, size.h);
    // On a polar sheet every longitude is written the way nearest the theater's middle, so a flight never swings round the Pole.
    return proj.curved ? { ...fit, center: proj.near(fit.center, base.origin), crosshairTarget: proj.near(fit.crosshairTarget, base.origin) } : fit;
  }, [mapState, !!staging, staging?.stage.beat, features, proj, base, size.w, size.h, padTarget]);
  // The opening frame follows its inset with an ease, so the chart re-settles as the room is laid out round it.
  const openLeft = useEased(opening?.left ?? 0, 500);
  const openBottom = useEased(opening?.bottom ?? 0, 500);
  const hold = useMemo(() => (opening ? proj.frame(size.w, size.h, { left: openLeft, bottom: openBottom }) : undefined), [opening, proj, size.w, size.h, openLeft, openBottom]);
  const scene = opening ? 'opening' : nodeId;
  const cameraKey = opening ? 'opening' : `${nodeId}|${target.center.lat},${target.center.lon},${target.zoom}|${target.crosshairTarget.lat},${target.crosshairTarget.lon}`;
  const lastScene = useRef(scene);
  const sameScene = lastScene.current === scene;
  useEffect(() => {
    lastScene.current = scene;
  }, [scene]);
  const { frame, nudge, recentre } = useCamera(target, cameraKey, proj, size.w - padTarget, size.h, sameScene ? BEAT_FLIGHT_MS : NODE_FLIGHT_MS, hold, BASEMAPS[theaterId].maxZoom);
  const terrain = useTerrain(theaterId);
  const morePlaces = usePlaces(theaterId);

  // Scaled as if the chart were only as wide as what is left of it, so a frame still fits beside the tray.
  const view: View = proj.view(frame.camera, size.w - pad, size.h);

  // Period maps: laid under the plots when a sentence calls for one, or when the user pins them on.
  const periodMaps = useMemo(
    () =>
      (exhibits ?? [])
        .filter((x) => x.georeference && x.image)
        .map((x) => ({ exhibit: x, bounds: imageBounds(x) }))
        // Larger sheets first, so a detailed sheet lies on top where two overlap.
        .sort((a, b) => (b.bounds.east - b.bounds.west) * (b.bounds.north - b.bounds.south) - (a.bounds.east - a.bounds.west) * (a.bounds.north - a.bounds.south)),
    [exhibits],
  );
  const keyRequested = new URLSearchParams(window.location.search).get('key') === '1';
  const [toolsOpen, setToolsOpen] = useState(keyRequested);
  const [moreNames, setMoreNames] = useState(false);
  const [relief, setRelief] = useState(true);
  const tools = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!toolsOpen) return;
    const outside = (e: PointerEvent) => {
      if (!tools.current?.contains(e.target as Node)) setToolsOpen(false);
    };
    const close = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      setToolsOpen(false);
      tools.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('keydown', close);
    };
  }, [toolsOpen]);
  const [bare, setBare] = useState(false);
  const [magnify, setMagnify] = useState(false);
  useEffect(() => {
    setBare(false);
    setMagnify(false);
  }, [nodeId, staging?.stage.sentenceIndex, opening !== undefined]);
  const [marks, setMarks] = useState<{ label: string; camera: typeof frame.camera }[]>([]);
  const [lens, setLens] = useState({ x: 0.5, y: 0.5 });
  const compact = size.w < 540;
  const [sheetOpacity, setSheetOpacity] = useState(92);
  const [pinned, setPinned] = useState(false);
  const underlays = useMemo(() => {
    const called = periodMaps.filter((m) => beat?.underlay?.includes(m.exhibit.exhibitId));
    // Prefer the sheet for the current sentence when the map is enabled.
    return pinned ? (called.length ? called : periodMaps) : [];
  }, [beat, periodMaps, pinned]);
  const underlay = underlays[0];
  // The terrain's lines fade out from under a period map, and back in when it is lifted.
  const linesAlpha = useEased(underlay ? 1 - sheetOpacity / 100 : 1, 400);
  // Sheets stay mounted once shown, so they fade rather than pop.
  const [loaded, setLoaded] = useState<string[]>([]);
  const underlayIds = underlays.map((u) => u.exhibit.exhibitId);
  const fresh = underlayIds.filter((id) => !loaded.includes(id));
  if (fresh.length > 0) setLoaded([...loaded, ...fresh]);
  const viewRef = useRef(view);
  viewRef.current = view;

  // Weather: laid over the chart while a sentence speaks of it; pinned, the last picture shown stays up.
  const pictures = staging?.briefing.weather;
  const [weatherPinned, setWeatherPinned] = useState(false);
  const [lastWeather, setLastWeather] = useState<{ weatherId: string; frame?: number }>();
  if (beat?.weather && (beat.weather.weatherId !== lastWeather?.weatherId || beat.weather.frame !== lastWeather?.frame)) setLastWeather(beat.weather);
  const weatherCall = truth ? undefined : (beat?.weather ?? (weatherPinned ? (lastWeather ?? (pictures?.[0] && { weatherId: pictures[0].weatherId })) : undefined));
  const weather = weatherCall && pictures?.find((p) => p.weatherId === weatherCall.weatherId);
  const [weatherFrame, setWeatherFrame] = useState(0);

  // What the chart is looking at, a little generously, in whole degrees so it changes only now and then.
  const { west: lookW, east: lookE, south: lookS, north: lookN } = proj.looking(view, pad);
  const looking = useMemo(() => ({ west: lookW, east: lookE, south: lookS, north: lookN }), [lookW, lookE, lookS, lookN]);
  const backdrop = useBackdrop(terrain, proj.scale, looking);
  const coverage = useMemo(() => landCoverage(base), [base]);
  // A line a degree, or every five or ten when the chart holds a great deal.
  const graticule = useMemo(() => graticuleFor(looking, proj.curved), [looking, proj]);

  const [cx, cy] = proj.world(view);
  const worldTransform = `translate(${view.w / 2 - cx * view.s} ${view.h / 2 - cy * view.s}) scale(${view.s})`;
  const at = (p: GeoPoint) => proj.screen(p, view);

  // Pan by dragging.
  const drag = useRef<{ x: number; y: number } | null>(null);
  // A printed town gives way to what the pencil writes over it. The pencil's notes and dated slips are placed
  // as they are drawn, after the towns, so the towns under them are taken off the chart once both are laid out.
  useLayoutEffect(() => {
    const root = wrap.current;
    if (!root) return;
    const hide = () => {
      const ink = bare ? [] : [...root.querySelectorAll<SVGGraphicsElement>('[data-ink="pencil"], [data-ink="slip"]')].map((el) => el.getBoundingClientRect()).filter((r) => r.width > 0);
      for (const town of root.querySelectorAll<SVGGElement>('[data-town]')) {
        const text = town.querySelector('text');
        const t = text?.getBoundingClientRect();
        const under = !!t && ink.some((r) => t.left < r.right + 2 && t.right > r.left - 2 && t.top < r.bottom + 1 && t.bottom > r.top - 1);
        town.style.visibility = under ? 'hidden' : '';
      }
    };
    hide();
    // The pencil's writing lands a moment after its sentence begins.
    const later = [window.setTimeout(hide, 350), window.setTimeout(hide, 1200)];
    return () => later.forEach((id) => window.clearTimeout(id));
  });
  const moveLens = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLens({ x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height });
  };
  const dragged = useRef(false);
  const onPointerDown = (e: React.PointerEvent) => {
    dragged.current = false;
    if (magnify) moveLens(e);
    drag.current = { x: e.clientX, y: e.clientY };
    // Capture on the plot itself so tapping it still produces a click.
    ((e.target as Element).closest('[data-feature]') ?? e.currentTarget).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    if (magnify) return moveLens(e);
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    if (!dragged.current && Math.hypot(dx, dy) < 4) return;
    dragged.current = true;
    drag.current = { x: e.clientX, y: e.clientY };
    const v = viewRef.current;
    const c = proj.unproject(v.w / 2 - dx, v.h / 2 - dy, v);
    nudge((cam) => ({ ...cam, ...c }));
  };
  const onPointerUp = () => (drag.current = null);

  // Zoom about the cursor. Needs a non-passive listener to stop page scroll.
  const zoomAbout = (factor: number, px?: number, py?: number) => {
    const v = viewRef.current;
    const x = px ?? v.w / 2;
    const y = py ?? v.h / 2;
    const anchor = proj.unproject(x, y, v);
    nudge((cam) => {
      const zoomed = { ...cam, zoom: cam.zoom * factor };
      const v2: View = proj.view(zoomed, v.w, v.h);
      const [sx, sy] = proj.screen(anchor, v2);
      return { ...zoomed, ...proj.unproject(v.w / 2 + (sx - x), v.h / 2 + (sy - y), v2) };
    });
  };
  const zoomRef = useRef(zoomAbout);
  zoomRef.current = zoomAbout;
  const scrollZoomRef = useRef(scrollZoom);
  scrollZoomRef.current = scrollZoom;
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (e.target instanceof Element && e.target.closest("details, figure, .chart-tools")) return;
      // Trackpad pinch arrives as a wheel event with ctrlKey set, so it still zooms.
      if (scrollZoomRef.current === 'modifier' && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomRef.current(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // With hindsight, a corrected plot is shown whatever overlay it was drawn on.
  const corrected = new Map(truth?.entries.filter((e) => e.kind !== 'UNPLOTTED').map((e) => [e.feature.featureId, e]));
  const visible = features.filter((f) => f.overlays.length === 0 || f.overlays.includes(mapState.overlayType) || corrected.has(f.featureId));
  const t = truth?.t ?? 0;
  // Everything drawn with a label, so printed place names can make way for it.
  const plotted = t > 0 ? [...visible, ...(truth?.entries.filter((e) => e.kind === 'UNPLOTTED').map((e) => e.feature) ?? [])] : visible;
  // The pointer is up only while the sentence is about one place as it stands now.
  const pointing = !opening && (staging?.stage.pointer ?? true);
  const [tx, ty] = pointing ? at(frame.cross) : [-9999, -9999];
  const moved = !opening && frame.locked && (Math.abs(frame.camera.zoom - target.zoom) > 0.01 ||
    Math.abs(frame.camera.lon - target.center.lon) > 0.00001 || Math.abs(frame.camera.lat - target.center.lat) > 0.00001);
  const detail = moreNames || bare || frame.camera.zoom > target.zoom * 1.3;
  const subject = visible.find(f => f.position && Math.hypot(at(f.position)[0] - tx, at(f.position)[1] - ty) < 10);
  // Keep the caption for a location with no matching plot, without repeating a label.
  const shown = pointing && !bare && !selectedId && !truth && !subject && !beat?.gesture;
  // A sentence about the past: what is plotted now stands back, but for the places the sentence names.
  const past = !truth && !!beat?.gesture?.earlier;
  const focus = beat?.focus && !truth ? new Set(beat.focus) : null;
  const kmToPx = (km: number) => proj.kmToPx(km, view);
  // Where plots crowd together at small scales, only the first keeps its label; what the sentence is about goes first.
  const pointedAt = new Set(gestureRefs(beat?.gesture).flatMap((r) => ('featureId' in r ? [r.featureId] : [])));
  const pencilled = new Set(namedPlaces(beat?.gesture).map((r) => r.label));
  const quiet = new Set<string>();
  // Lettering claims its ground in order of importance: plots, the pencil's own names, printed towns, then road and river names.
  const taken: Box[] = [];
  const spotOf = new Map<string, LabelAt>();
  // Ellipses mark abbreviated names. Keep short qualifiers and never
  // collapse distinct plots into the same label.
  const short = (f: MapFeature) => {
    if (f.label.length <= 28) return f.label;
    const first = f.label.split(/, | \(/)[0]!;
    return first.length < f.label.length ? first + '…' : f.label;
  };
  const plotLabel = (f: MapFeature) => !onSelect || detail || short(f) === f.label ||
    visible.some(other => other !== f && short(other) === short(f)) ? f.label : short(f);
  const own = new Map<string, Box>();
  const ringed = new Set<string>();
  const pins = new Map<number, [number, number]>();
  const onChart = (x: number, y: number) => x >= 0 && x <= view.w && y >= 0 && y <= size.h;
  // The scale and the locator stand in the bottom left corner. The locator stands down when the sentence names something under it.
  const said = [...gestureRefs(beat?.gesture), ...(beat?.focus ?? []).map((featureId) => ({ featureId }))].flatMap((r) => resolveRef(r, features)?.points ?? []).map(at);
  const locatorBox = { x0: 0, x1: FURNITURE.inset + FURNITURE.w + 6, y0: size.h - FURNITURE.inset - FURNITURE.scaleH - FURNITURE.locatorH - 6, y1: size.h };
  const locator = moved && size.w >= 540 && locatorUseful(proj, view, size.w - pad) && !said.some(([x, y]) => x < locatorBox.x1 && y > locatorBox.y0);
  if (!opening) taken.push(locator ? locatorBox : { ...locatorBox, y0: size.h - FURNITURE.inset - FURNITURE.scaleH - 6 });
  if (!opening) {
    taken.push(
      { x0: 0, x1: 112, y0: 0, y1: 62 },
      { x0: size.w - 158, x1: size.w, y0: size.h - 62, y1: size.h },
    );
    if (exhibit) taken.push({ x0: size.w - 160, x1: size.w, y0: 0, y1: 60 });
  }
  const light = !truth && !opening ? staging?.briefing.setting.light : undefined;
  const dark = useEased(light === 'NIGHT' ? 1 : light === 'DUSK' ? 0.5 : 0, 1200);
  // The lamp is turned on what is being shown: its pool of light follows the pointer, most of the way.
  const [lampX, lampY] = opening ? [50, 46] : ((([x, y]) => [Math.min(86, Math.max(14, 50 + ((x / size.w) * 100 - 50) * 0.7)), Math.min(84, Math.max(16, 46 + ((y / size.h) * 100 - 46) * 0.7))])(at(frame.cross)) as [number, number]);
  const furnitureCount = taken.length;
  {
    // Reserve the numbered pins before fitting labels and printed towns.
    const plots = truth ? plotted.map(f => {
      const entry = corrected.get(f.featureId);
      return entry?.kind === 'MISPLACED' && entry.final && f.position
        ? {...f,position:lerpGeo(f.position,entry.final,t)} : f;
    }) : visible;
    if (truth) {
      taken.push({x0:0,x1:size.w,y0:0,y1:50}, {x0:size.w-60,x1:size.w,y0:0,y1:125});
      if (t > 0) for (const e of truth.entries) {
        if (!e.final) continue;
        const [x,y] = at(e.final);
        const edge = edgePointer(x,y,size.w,size.h,34);
        const cx = edge?.x ?? x, cy = edge?.y ?? y;
        const start = edge ? edge.angle*Math.PI/180 + Math.PI : -2.45;
        // Nearby sites (and bearings that share an edge) need distinct pins.
        // Try the nearest ring first, keeping the controls and locator clear.
        for (let i=0; i<32; i++) {
          const radius = 27 + Math.floor(i/8)*22;
          const a = start + (i%8)*Math.PI/4;
          const px = cx+radius*Math.cos(a), py = cy+radius*Math.sin(a);
          const box = {x0:px-11,x1:px+11,y0:py-11,y1:py+11};
          if (!inside(box,size.w,size.h) || !free(box,taken)) continue;
          pins.set(e.n,[px,py]);
          taken.push(box);
          break;
        }
      }
    }
    // A place the pencil names in its own words: the plot standing on it keeps its symbol and gives up its label.
    const named = namedPlaces(beat?.gesture).map(at);
    for (const f of plots) {
      if (!f.position) continue;
      const [x, y] = at(f.position);
      if (named.some(([nx, ny]) => Math.hypot(nx - x, ny - y) < 14)) quiet.add(f.featureId);
    }
    // No label is laid over a symbol or under the reticle.
    for (const f of plots) {
      if (!f.position) continue;
      const [x, y] = at(f.position);
      const sym = symbolBox(f, x, y);
      if (sym) {
        taken.push(sym);
        own.set(f.featureId, sym);
      }
    }
    if (pointing && !selectedId) {
      taken.push({ x0: tx - 20, x1: tx + 20, y0: ty - 20, y1: ty + 20 });
      if (subject) ringed.add(subject.featureId);
    }
    if (selectedId) ringed.add(selectedId);
    // The pencil's rings: no other label is written inside one, and a ringed plot's own label stands outside it.
    for (const ref of gestureRefs(beat?.gesture)) {
      const r = resolveRef(ref, features);
      if (!r || r.points.length !== 1) continue;
      const [x, y] = at(r.points[0]!);
      const box = { x0: x - RING, x1: x + RING, y0: y - RING, y1: y + RING };
      taken.push(box);
      if (r.featureId) {
        own.set(r.featureId, box);
        ringed.add(r.featureId);
      }
    }
    for (const n of pencilSpots(namedPlaces(beat?.gesture).map((r) => ({ label: r.label, xy: at(r) })), 12.5, offLimits(size.w - pad - 10))) taken.push(textBox(n.at.x, n.at.y, n.label, 12.5, n.at.anchor));
    const rank = (f: MapFeature) => f.featureId === selectedId ? -1 :
      focus?.has(f.featureId) || pointedAt.has(f.featureId) || f.featureId === subject?.featureId ? 0 : 1;
    const labelLimit = compact ? 4 : Math.max(5, Math.min(10, Math.floor(size.w * size.h / 95000)));
    // Points before lines, and what the sentence is about before the rest.
    // Works are the ground the plots stand on: they are lettered last, and only where there is room.
    const order = [...plots].sort((a, b) => rank(a) - rank(b) || Number(a.kind === 'WORKS') - Number(b.kind === 'WORKS') || Number(!!a.path) - Number(!!b.path));
    for (const f of order) {
      if (quiet.has(f.featureId)) continue;
      if (!detail && rank(f) > 0 && spotOf.size >= labelLimit) {
        quiet.add(f.featureId);
        continue;
      }
      const text = plotLabel(f) + (f.confidence === 'SUSPECTED' ? ' ?' : '');
      const { spots, size: fontSize } = labelSpots(f, at, f.radiusKm ? kmToPx(f.radiusKm) : 0, ringed.has(f.featureId) ? RING : 0);
      // A plot off the edge of the chart keeps no label: half a name at the margin says nothing.
      const here = f.position ? at(f.position) : undefined;
      const spot = here && !onChart(here[0], here[1]) ? undefined : spots.find((sp) => {
        const box = textBox(sp.x, sp.y, text, fontSize, sp.anchor);
        // Its own symbol is the one thing a label may touch.
        return free(box, taken.filter((t) => t !== own.get(f.featureId))) && inside(box, view.w, size.h);
      });
      if (!spot) {
        quiet.add(f.featureId);
        continue;
      }
      spotOf.set(f.featureId, spot);
      taken.push(textBox(spot.x, spot.y, text, fontSize, spot.anchor));
    }
  }
  // What the weather's own name must keep clear of.
  const plotBoxes = [...taken];
  // Keep the plot layout for the fade, but give its label space back to the base chart.
  if (bare) taken.length = furnitureCount;
  // Printed towns make way for all of the above and for one another, the larger places first.
  // The basemap's own places first, then the generated ones, each in the order of the zoom it appears at.
  const towns: { id: string; name: string; x: number; y: number; sea: boolean; kind?: PlaceKind; size: number }[] = [];
  const printable = useMemo(() => [...[...base.places].sort((a, b) => a.minZoom - b.minZoom), ...(morePlaces?.places ?? [])], [base, morePlaces]);
  const townLimit = Math.max(2, Math.min(7, Math.floor(view.w * view.h / 120000)));
  for (const p of printable) {
    if (!detail && towns.length >= townLimit) break;
    if (frame.camera.zoom < p.minZoom) continue;
    const [x, y] = at(p);
    if (x < -80 || x > size.w + 80 || y < -20 || y > size.h + 20 || (!bare && pencilled.has(p.name))) continue;
    const sea = 'sea' in p && !!p.sea;
    const kind = 'kind' in p ? p.kind : undefined;
    // A period map prints its own names: the chart's are not set over them a second time.
    if (!sea && underlays.some(({ bounds: b }) => p.lon > b.west && p.lon < b.east && p.lat > b.south && p.lat < b.north)) continue;
    // A plot standing on the place says where it is; the name beside it would only crowd the plot's own.
    if (!bare && !sea && plotted.some((f) => f.position && Math.hypot(at(f.position)[0] - x, at(f.position)[1] - y) < 14)) continue;
    const fontSize = kind === undefined || kind === 'CITY' || kind === 'TOWN' ? 11 : 10;
    if (!sea) {
      const box = textBox(x + 5, y - 4, p.name, fontSize);
      const dot = { x0: x - 3, x1: x + 3, y0: y - 3, y1: y + 3 };
      if (!inside(box, view.w, size.h) || !free(box, taken) || !free(dot, taken)) continue;
      taken.push(box, dot);
    }
    towns.push({ id: `${p.name}|${p.lat},${p.lon}`, name: p.name, x, y, sea, kind, size: fontSize });
  }
  // Road, railway and stream names take the first clear stretch of their line.
  const names: LineName[] = [];
  if (!underlay && detail) {
    // The theater's own lines first; a river the backdrop carries on past them is the same name, printed once.
    const lines = [...(terrain?.lines ?? []), ...(backdrop.lines?.lines ?? [])];
    for (const spots of lineNames({ lines }, frame.camera.zoom, (lon, lat) => proj.screen({ lat, lon }, view), size.w, size.h)) {
      const spot = spots.find((n) => free(turnedBox(n.x, n.y - 7, textWidth(n.name, 10.5) + 6, 15, n.angle), taken));
      if (!spot) continue;
      names.push(spot);
      taken.push(turnedBox(spot.x, spot.y - 7, textWidth(spot.name, 10.5) + 6, 15, spot.angle));
    }
  }
  const lensSize = Math.min(220, size.w * 0.43, size.h * 0.52);
  const lx = lens.x * size.w, ly = lens.y * size.h;
  const featureProps = (f: MapFeature) => ({ onSheet: !!underlay, f: { ...f, label: plotLabel(f) }, quiet: quiet.has(f.featureId), labelAt: spotOf.get(f.featureId), at, cross: [tx, ty] as [number, number], zoom: frame.camera.zoom, radiusPx: f.radiusKm ? proj.kmToPx(f.radiusKm, view) : 0, rangePx: f.work?.rangeKm ? proj.kmToPx(f.work.rangeKm, view) : 0, scatter: f.featureId === scattering ? scatterT : 0, north: proj.northAt(f.position ?? f.path?.[0] ?? view) });

  return (
    <div
      ref={wrap}
      data-bare={bare}
      className={`relative h-full w-full min-w-0 cursor-grab overflow-hidden select-none active:cursor-grabbing ${scrollZoom === 'modifier' ? 'touch-pan-y' : 'touch-none'} ${opening ? 'pointer-events-none' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Ground base={base} proj={proj} view={view} w={size.w} h={size.h} zoom={frame.camera.zoom} terrain={terrain} backdrop={backdrop} coverage={coverage} graticule={graticule} looking={looking} linesAlpha={linesAlpha} relief={relief} />
      <svg width={size.w} height={size.h} role={onSelect ? 'group' : 'img'} aria-label={`Theater map. ${OVERLAY_LABEL[mapState.overlayType]}, centred on ${mapState.crosshairTarget.label}.`} className="absolute inset-0 block font-type">
        <defs>
          <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          </pattern>
          <radialGradient id="lamp" cx={`${lampX.toFixed(1)}%`} cy={`${lampY.toFixed(1)}%`} r={`${(75 - dark * 9).toFixed(1)}%`}>
            <stop offset={`${(55 - dark * 12).toFixed(1)}%`} stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity={opening ? 0.55 : 0.62 + dark * 0.2} />
          </radialGradient>
          {/* Wax pencil on paper: a slight wobble on anything drawn by hand. */}
          <filter id="rough" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" />
          </filter>
        </defs>

        {dark > 0.01 && <rect width={size.w} height={size.h} fill="#030d18" opacity={(dark * 0.36).toFixed(3)} pointerEvents="none" />}
        {/* Sea, graticule, land and terrain are on the canvas beneath (`Ground`); a period map lies over them, under the plots. */}
        <g transform={worldTransform}>
          {periodMaps
            .filter((m) => loaded.includes(m.exhibit.exhibitId))
            .map(({ exhibit: x }) => (
              // Only the map itself goes under the plots: the sheet's title and imprint stay in the tray.
              <g key={x.exhibitId} transform={proj.imageTransform(x.georeference!)} clipPath={x.georeference!.neatline ? `url(#neat-${x.exhibitId})` : undefined}>
                {x.georeference!.neatline && (
                  <clipPath id={`neat-${x.exhibitId}`}>
                    <rect x={x.georeference!.neatline[0]} y={x.georeference!.neatline[1]} width={x.georeference!.neatline[2]} height={x.georeference!.neatline[3]} />
                  </clipPath>
                )}
                <image
                  href={assetUrl(x.image!.file)}
                  width={x.image!.width}
                  height={x.image!.height}
                  preserveAspectRatio="none"
                  opacity={underlayIds.includes(x.exhibitId) ? sheetOpacity / 100 : 0}
                  style={{ transition: 'opacity 0.35s', filter: 'sepia(0.35) brightness(0.66) contrast(1.12)' }}
                />
              </g>
            ))}
        </g>

        {/* Road, railway and stream names, printed along the line */}
        <g fontSize="10.5" fontStyle="italic" opacity={underlay ? 0 : 1} style={{ transition: 'opacity 0.5s' }}>
          {names.map((n) => (
            <text key={n.name} x={n.x} y={n.y - 3} textAnchor="middle" transform={`rotate(${n.angle.toFixed(1)} ${n.x.toFixed(1)} ${n.y.toFixed(1)})`} fill={n.kind === 'STREAM' ? 'var(--color-neutral)' : 'var(--color-paper)'} fillOpacity="0.6" style={HALO}>
              {n.name}
            </text>
          ))}
        </g>

        {/* Graticule figures along the top and left edges */}
        <g display={detail ? undefined : "none"} fill="var(--color-paper)" fillOpacity="0.85" style={HALO} fontSize="10">
          {proj.curved
            ? // Meridians fan out of the Pole and parallels ring it: each is lettered where it crosses the middle of the chart.
              [
                ...((taken: { x: number; y: number }[]) => graticule.lons.map((lon) => {
                  // Where the meridian runs off the top of the chart (or, failing that, the bottom), out of the way of the plots.
                  const [px, py] = at({ lat: -90, lon });
                  const [qx, qy] = at({ lat: -60, lon });
                  const [dx, dy] = [qx - px, qy - py];
                  const edge = (ey: number) => (Math.abs(dy) < 1e-6 || (ey - py) / dy <= 0 ? undefined : px + ((ey - py) / dy) * dx);
                  const top = edge(0);
                  const bottom = edge(size.h);
                  const [x, y] = top !== undefined && top > 30 && top < size.w - 40 ? [top, 14] : bottom !== undefined && bottom > 30 && bottom < size.w - 40 ? [bottom, size.h - 6] : [NaN, NaN];
                  const l = ((((lon + 180) % 360) + 360) % 360) - 180;
                  // Towards the Pole the meridians crowd together: a figure too near one already lettered is left off.
                  if (Number.isNaN(x) || taken.some((t) => t.y === y && Math.abs(t.x - x) < 46)) return null;
                  taken.push({ x, y });
                  return <text key={`m${lon}`} x={x + 4} y={y}>{`${Math.abs(l)}°${l < 0 ? 'W' : l > 0 && l < 180 ? 'E' : ''}`}</text>;
                }))([]),
                ...graticule.lats.map((lat) => {
                  // Where the parallel's arc runs off the left of the chart (failing that, the right): clear of the middle, where the plots are.
                  if (lat <= -90) return null;
                  let hit: [number, number] | undefined;
                  for (const edge of [8, size.w - 44]) {
                    let prev: [number, number] | undefined;
                    for (let lon = looking.west; lon <= looking.east && !hit; lon += 0.5) {
                      const p = at({ lat, lon });
                      if (prev && (prev[0] - edge) * (p[0] - edge) <= 0 && Math.abs(p[0] - prev[0]) < 200) {
                        const t = (edge - prev[0]) / (p[0] - prev[0] || 1);
                        const y = prev[1] + (p[1] - prev[1]) * t;
                        if (y > 30 && y < size.h - 24) hit = [edge, y];
                      }
                      prev = p;
                    }
                    if (hit) break;
                  }
                  return hit ? <text key={`p${lat}`} x={hit[0]} y={hit[1] - 3}>{`${Math.abs(lat)}°S`}</text> : null;
                }),
              ]
            : [
                ...graticule.lons.map((lon) => {
                  const [x] = at({ lat: view.lat, lon });
                  return x > 30 && x < size.w - 20 ? (
                    <text key={`m${lon}`} x={x + 4} y={14}>{`${Math.abs(lon)}°${lon < 0 ? 'W' : lon > 0 ? 'E' : ''}`}</text>
                  ) : null;
                }),
                ...graticule.lats.map((lat) => {
                  const [, y] = at({ lat, lon: view.lon });
                  return y > 30 && y < size.h - 20 ? <text key={`p${lat}`} x={6} y={y - 4}>{`${Math.abs(lat)}°${lat < 0 ? 'S' : lat > 0 ? 'N' : ''}`}</text> : null;
                }),
              ]}
        </g>

        {/* Printed place names */}
        <g fontSize="11">
          {towns.map((p) =>
            p.sea ? (
              <text key={p.id} x={p.x} y={p.y} textAnchor="middle" fill="var(--color-neutral)" fillOpacity="0.85" style={HALO} fontStyle="italic" fontSize="13" letterSpacing="3">
                {p.name}
              </text>
            ) : (
              <g key={p.id} data-town="" color="var(--color-paper)" fill="var(--color-paper)" opacity={p.kind === undefined || p.kind === 'CITY' || p.kind === 'TOWN' || p.kind === 'NAMED' ? 0.63 : 0.45}>
                <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
                  <PlaceMark kind={p.kind} />
                </g>
                <text x={p.x + 5} y={p.y - 4} fontSize={p.size} style={HALO} data-ink="town">{p.name}</text>
              </g>
            ),
          )}
        </g>

        <g className="tracing">
        {/* Tidal shores, with the tide as the room had it: under the weather and the plots */}
        {!truth &&
          staging?.briefing.shores
            ?.filter((sh) => sh.overlays.length === 0 || sh.overlays.includes(mapState.overlayType))
            .map((sh) => <ShoreMark key={sh.shoreId} low={sh.lowWater.map(at)} high={sh.highWater.map(at)} tide={sh.tide} />)}

        {/* Weather: over the ground and its names, under the plots */}
        {weather && <WeatherLayer key={weather.weatherId} picture={weather} hold={weatherCall?.frame} at={at} kmToPx={kmToPx} w={size.w} h={size.h} onFrame={setWeatherFrame} avoid={plotBoxes} maxX={size.w - pad} north={proj.northAt(view)} />}

        <rect width={size.w} height={size.h} fill="url(#lamp)" pointerEvents="none" />
        {/* Plotted features for the active overlay */}
        <g key={mapState.overlayType} className="plot-in">
          {visible.map((f) => {
            const entry = corrected.get(f.featureId);
            if (!truth) {
              const point = f.position && at(f.position);
              const active = selectedId === f.featureId;
              const pickable = !!onSelect && !opening && !bare && !magnify;
              const canFocus = pickable && (point ? onChart(...point) : spotOf.has(f.featureId));
              return (
                <g key={f.featureId} data-feature={f.featureId} data-active={active || focus?.has(f.featureId) || pointedAt.has(f.featureId)}
                  role={pickable ? 'button' : undefined} tabIndex={canFocus ? 0 : undefined}
                  aria-label={`${f.label}, ${f.allegiance === 'NOTIONAL' ? 'notional' : CONFIDENCE_WORD[f.confidence]}`}
                  aria-pressed={pickable ? active : undefined}
                  onClick={pickable ? () => { if (!dragged.current) onSelect(f); } : undefined}
                  onKeyDown={pickable ? e => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(f); }
                  } : undefined}
                  opacity={active || (focus ? focus.has(f.featureId) : !past || pointedAt.has(f.featureId)) ? 1 : 0.42} style={{ transition: 'opacity 0.5s' }}>
                  <title>{f.label} · {CONFIDENCE_WORD[f.confidence]}</title>
                  {(active || focus?.has(f.featureId)) && <FocusMark f={f} at={at} radiusPx={f.radiusKm ? kmToPx(f.radiusKm) : 0} />}
                  <Feature {...featureProps(f)} />
                  {pickable && point && <circle cx={point[0]} cy={point[1]} r="18" fill="transparent" />}
                </g>
              );
            }
            if (!entry) {
              // Nothing is known either way: let it recede behind the corrections.
              return (
                <g key={f.featureId} opacity={lerp(1, 0.4, t)}>
                  <Feature {...featureProps(f)} />
                </g>
              );
            }
            // DISPERSED: the herd breaks up as the reveal runs.
            if (entry.kind === 'DISPERSED') return <Feature key={f.featureId} {...featureProps(f)} scatter={t} />;
            if (entry.kind === 'AS_PLOTTED') return <Feature key={f.featureId} {...featureProps(t > 0.5 ? { ...f, confidence: 'CONFIRMED' } : f)} />;
            if (entry.kind === 'GHOST') {
              const [gx, gy] = f.position ? at(f.position) : [0, 0];
              return (
                <g key={f.featureId}>
                  <g opacity={lerp(1, 0.3, t)}>
                    <Feature {...featureProps(f)} />
                  </g>
                  {f.position && t > 0 && (
                    <path d={`M${gx - 16} ${gy - 16}L${gx + 16} ${gy + 16}M${gx - 16} ${gy + 16}L${gx + 16} ${gy - 16}`} stroke="var(--color-lamp)" strokeWidth="3" strokeLinecap="round" opacity={t} />
                  )}
                </g>
              );
            }
            // MISPLACED: the plot fades where the room had it; a confirmed copy travels to where it was.
            const from = f.position;
            const to = entry.final;
            const now = from && to ? lerpGeo(from, to, t) : undefined;
            const [x0, y0] = from ? at(from) : [0, 0];
            const [x1, y1] = now ? at(now) : [0, 0];
            return (
              <g key={f.featureId}>
                <g opacity={lerp(1, 0.3, t)}>
                  <Feature {...featureProps(f)} quiet={t > 0 || quiet.has(f.featureId)} />
                </g>
                {now && t > 0 && (
                  <>
                    <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="var(--color-lamp)" strokeWidth="1.5" strokeDasharray="4 4" opacity={t} />
                    <Feature {...featureProps({ ...f, position: now, confidence: t > 0.5 ? 'CONFIRMED' : f.confidence })} />
                  </>
                )}
              </g>
            );
          })}
        </g>

        {truth && t > 0 && (
          <g opacity={t}>
            {truth.entries
              .filter((e) => e.kind === 'UNPLOTTED')
              .map((e) => {
                const p = e.final;
                const [ux, uy] = p ? at(p) : [0, 0];
                return (
                  <g key={e.feature.featureId}>
                    {p && <circle cx={ux} cy={uy} r="22" fill="none" stroke="var(--color-lamp)" strokeWidth="1.5" strokeDasharray="3 3" />}
                    <Feature {...featureProps({ ...e.feature, confidence: 'CONFIRMED' })} />
                  </g>
                );
              })}
            {truth.entries.map((e) => {
              if (!e.final) return null;
              const [ex, ey] = at(e.final);
              const edge = edgePointer(ex, ey, size.w, size.h, 34);
              const [px,py] = pins.get(e.n) ?? [edge?.x ?? ex-22,edge?.y ?? ey-18];
              if (!edge) return (
                <g key={e.n}>
                  <line x1={ex} y1={ey} x2={px} y2={py} stroke="var(--color-lamp)" opacity=".65" />
                  <TruthBadge n={e.n} x={px} y={py} />
                </g>
              );
              const moved = e.kind === 'MISPLACED' && e.feature.position ? `, ${Math.round(distanceKm(e.feature.position, e.final) / 10) * 10} km away` : '';
              const leftHalf = edge.x < size.w / 2;
              return (
                <g key={e.n}>
                  <path d="M0 0L-14 -7L-14 7Z" fill="var(--color-lamp)" transform={`translate(${edge.x} ${edge.y}) rotate(${edge.angle})`} />
                  <line x1={edge.x} y1={edge.y} x2={px} y2={py} stroke="var(--color-lamp)" />
                  <TruthBadge n={e.n} x={px} y={py} />
                  <title>{`${e.feature.label}, off chart${moved}`}</title>
                  {size.w >= 540 && <text
                    x={px + (leftHalf ? 13 : -13)}
                    y={py + 4}
                    textAnchor={leftHalf ? 'start' : 'end'}
                    fontSize="12"
                    fill="var(--color-lamp)"
                    style={HALO}
                  >
                    {`${e.feature.label}: off chart${moved}`}
                  </text>}
                </g>
              );
            })}
          </g>
        )}



        {/* The advisor's hand: the mark for this sentence, and a fading trace of the one before */}
        {staging && !truth && (
          <g key={`${nodeId}:${staging.stage.sentenceIndex}`}
            style={role ? { '--color-lamp': `color-mix(in srgb, ${ROLE_META[role].color} 60%, #ffc15a)` } as React.CSSProperties : undefined}>
            {/* The mark before lingers only while the story stays in the same time: not from the past into now, nor back. */}
            {staging.stage.previous?.gesture && !staging.stage.previous.gesture.earlier === !beat?.gesture?.earlier && beat?.gesture && (
              <GestureMark gesture={staging.stage.previous.gesture} features={features} at={at} kmToPx={kmToPx} maxX={size.w - pad} ghost />
            )}
            {beat?.gesture && <GestureMark gesture={beat.gesture} features={features} at={at} kmToPx={kmToPx} maxX={size.w - pad} avoid={plotBoxes} />}
          </g>
        )}

        {/* A local ring leaves the rest of the chart clear. */}
        <g pointerEvents="none" stroke="var(--color-lamp)" fill="none" opacity={!pointing || selectedId ? 0 : truth ? t : 1} style={{ transition: 'opacity 0.5s' }}>
          <g transform={`translate(${tx} ${ty})`}>
            <circle r="15" strokeWidth="1.5" />
            <path d="M-26 0H-15M15 0H26M0-26V-15M0 15V26" strokeWidth="2.5" />
            {frame.locked && <circle key={cameraKey} r="15" strokeWidth="2" className="reticle-lock" />}
          </g>
        </g>
        </g>
      </svg>

      {magnify && (
        <div className="pointer-events-none absolute overflow-hidden rounded-full ring-2 ring-lamp shadow-2xl"
          style={{ width: lensSize, height: lensSize, left: lx - lensSize / 2, top: ly - lensSize / 2 }}>
          <Ground base={base} proj={proj}
            view={{ ...proj.unproject(lx, ly, view), w: lensSize, h: lensSize, s: view.s * 2 }}
            w={lensSize} h={lensSize} zoom={frame.camera.zoom * 2} terrain={terrain} backdrop={backdrop}
            coverage={coverage} graticule={graticule} looking={looking} linesAlpha={1} />
          <span className="absolute inset-x-0 bottom-2 mx-auto w-fit bg-ink/80 px-2 font-type text-xs text-paper">2&times; terrain</span>
        </div>
      )}
      {magnify && <button type="button" onPointerDown={e => e.stopPropagation()}
        className="hud-panel absolute top-1/2 left-2 z-30 p-2 font-type text-xs text-lamp"
        onClick={() => setMagnify(false)}>Close lens</button>}
      {bare && <button type="button" className="hud-panel absolute top-3 left-28 z-30 p-2 font-type text-sm text-lamp"
        onPointerDown={e => e.stopPropagation()} onClick={() => setBare(false)}>Restore plots</button>}
      {!opening && underlay && !bare && (
        <div className="hud-panel pointer-events-none absolute top-3 left-28 z-10 hidden px-2.5! py-1! font-type text-xs text-lamp lg:block">
          Period map · {sheetOpacity}%
        </div>
      )}

      {/* Bottom left: the scale, north and the locator; beside them what the weather is and where the pointer rests */}
      <div className={`pointer-events-none absolute bottom-3 left-3 flex max-w-[78%] items-end gap-2 transition-opacity duration-500 motion-reduce:transition-none ${opening ? 'invisible opacity-0' : ''}`}>
        <ChartFurniture base={base} proj={proj} view={view} clearW={size.w - pad} terrain={terrain} subject={pointing ? frame.cross : undefined} locator={locator} onLocate={p => nudge(c => ({ ...c, ...p }))} />
        <div className="flex min-w-0 flex-col items-start gap-1.5">
          {weather && <WeatherCaption picture={weather} frame={Math.min(weatherFrame, weather.frames.length - 1)} />}
          {shown && (
            <div className="hud-panel px-2.5! py-1.5! font-type text-paper">
              <div className="text-sm leading-tight" title={formatCoord(mapState.crosshairTarget)}>{mapState.crosshairTarget.label}</div>
            </div>
          )}
        </div>
      </div>

      {!opening && <>
        <div className="chart-tools" ref={tools} onPointerDown={e => e.stopPropagation()}>
          <button type="button" className="chart-action flex items-center gap-2" aria-expanded={toolsOpen} onClick={() => setToolsOpen(!toolsOpen)}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" aria-hidden="true">
              <path d="M2 6l8-4 8 4-8 4zM2 10l8 4 8-4M2 14l8 4 8-4"/>
            </svg>Map
          </button>
          {toolsOpen && <div className="chart-options" style={{ maxHeight: Math.max(92, size.h - 70) }}>
            {staging && mapState.overlayType !== 'NONE' && <p className="px-3 py-2 text-paper-dim">
              {mapState.overlayType === 'ENEMY_DISPOSITIONS' && staging.briefing.otherSide ? staging.briefing.otherSide : OVERLAY_LABEL[mapState.overlayType]}
            </p>}
            <button className="chart-action" aria-pressed={moreNames} onClick={() => setMoreNames(!moreNames)}>More place names</button>
            {!!terrain?.shade?.length && <button className="chart-action" aria-pressed={relief} onClick={() => setRelief(!relief)}>Shaded relief</button>}
            {onTogglePanel && <button className="chart-action" onClick={() => { setToolsOpen(false); onTogglePanel(); }}>{mapOnly ? 'Show report' : 'Map only'}</button>}
            {staging && <>
              <button className="chart-action" aria-pressed={magnify} onClick={() => { setToolsOpen(false); setMagnify(!magnify); }}>Terrain lens</button>
              <button className="chart-action" aria-pressed={bare} onClick={() => { setBare(!bare); setToolsOpen(false); }}>{bare ? 'Restore plots' : 'Lift plots'}</button>
              {periodMaps.length > 0 && <button className="chart-action" aria-pressed={!!underlay}
                onClick={() => setPinned(!underlay)}>Period map</button>}
              {underlay && <label className="p-3">Map opacity · {sheetOpacity}%
                <input aria-label="Period map opacity" type="range" className="w-full accent-lamp" min="5" max="100" value={sheetOpacity} onChange={e => setSheetOpacity(e.currentTarget.valueAsNumber)} />
              </label>}
              {pictures && pictures.length > 0 && <button className="chart-action" aria-pressed={weatherPinned} onClick={() => setWeatherPinned(!weatherPinned)}>Keep weather visible</button>}
              <button className="chart-action" disabled={marks.length >= 3} onClick={() => setMarks([...marks, { label: formatCoord(frame.camera), camera: frame.camera }])}>
                Save view ({marks.length}/3)
              </button>
              {marks.map((m, i) => <div key={i} className="flex">
                <button className="chart-action flex-1" onClick={() => { nudge(() => m.camera); setToolsOpen(false); }}>{i + 1}. {m.label}</button>
                <button className="chart-action" aria-label={`Remove view ${i + 1}`} onClick={() => setMarks(marks.filter(x => x !== m))}>×</button>
              </div>)}
            </>}
            {truth && t > 0.5 ? <TruthLegend dispersed={truth.entries.some((e) => e.kind === 'DISPERSED')} story={truth.revealedLabel !== undefined} /> : <Legend light={light} document={staging?.briefing.advisors.every((x) => x.document) ?? false} other={otherSide ?? staging?.briefing.otherSide} plotted={new Set(features.map((f) => f.allegiance))} works={visible.flatMap((f) => (f.kind === 'WORKS' && f.work ? [f.work] : []))} herd={visible.some((f) => f.kind === 'HERD')} weather={weather ? [...new Set(weather.frames.flatMap((fr) => fr.systems.map((x) => x.kind)))] : undefined} attribution={underlay ? `Period map${underlays.length > 1 ? 's' : ''} of ${[...new Set(underlays.map((u) => u.exhibit.dated))].join(', ')}, fitted to the ground to about ${Math.round(Math.max(...underlays.map((u) => u.exhibit.georeference!.rmsMetres)) / 10) * 10} m.` : [terrain?.attribution, morePlaces?.attribution, backdrop.lines?.attribution].filter(Boolean).join(', ') || undefined} />}
          </div>}
        </div>
        <div className="chart-zoom" onPointerDown={e => e.stopPropagation()}>
          {moved && <button className="chart-action chart-center" aria-label="Return to the plotted target" onClick={recentre}>Center</button>}
          <button className="chart-action" aria-label="Zoom out" onClick={() => zoomAbout(1 / 1.5)}>−</button>
          <button className="chart-action" aria-label="Zoom in" onClick={() => zoomAbout(1.5)}>+</button>
        </div>
        {exhibit && !selectedId && <button className="chart-action chart-paper" onPointerDown={e => e.stopPropagation()}
          aria-expanded={!!shownExhibit} aria-haspopup={separateExhibit ? 'dialog' : undefined} onClick={() => { staging?.pause(); setPaperOpen(!shownExhibit); }}>
          {shownExhibit && !separateExhibit ? 'Close exhibit' : 'View exhibit'}
        </button>}
      </>}

      {staging && <ExhibitTray briefing={staging.briefing} shown={shownExhibit} width={trayWidth}
        onDismiss={separateExhibit ? () => setPaperOpen(false) : undefined} />}
    </div>
  );
}

function TruthBadge({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="9" fill="var(--color-lamp)" stroke="var(--color-sea)" strokeWidth="2" />
      <text y="4" textAnchor="middle" fontSize="11" fontWeight="bold" fill="var(--color-ink)">
        {n}
      </text>
    </g>
  );
}

/**
 * The chart's key, folded behind a button until asked for (owner, November 2026: the chart should
 * read without it, but it is never left out). `?key=1` opens it, for screenshots.
 */
function KeyFold({ children }: { children: React.ReactNode }) {
  return (
    <details open={new URLSearchParams(window.location.search).get('key') === '1' || undefined}>
      <summary className="chart-action">Map key</summary>
      <ul className="space-y-2 px-3 pb-3 text-xs text-paper-dim">{children}</ul>
    </details>
  );
}

function TruthLegend({ dispersed, story }: { dispersed: boolean; story: boolean }) {
  const row = (mark: React.ReactNode, text: string) => (
    <li className="flex items-center gap-2">
      <svg width="22" height="12" aria-hidden="true">
        {mark}
      </svg>
      {text}
    </li>
  );
  return (
    <KeyFold>
      {row(<line x1="0" y1="6" x2="22" y2="6" stroke="var(--color-enemy)" strokeWidth="2" />, story ? `${TRUTH_LABEL.AS_PLOTTED}, and so in the story` : `${TRUTH_LABEL.AS_PLOTTED}, now confirmed`)}
      {row(<line x1="0" y1="6" x2="22" y2="6" stroke="var(--color-lamp)" strokeWidth="1.5" strokeDasharray="4 4" />, story ? `${TRUTH_LABEL.MISPLACED}: moved to where the story or the reading puts it` : `${TRUTH_LABEL.MISPLACED}: moved to where it was`)}
      {row(<path d="M5 1L17 11M5 11L17 1" stroke="var(--color-lamp)" strokeWidth="2.5" />, `${TRUTH_LABEL.GHOST}`)}
      {dispersed && row(<HerdGlyph spread />, `${TRUTH_LABEL.DISPERSED}: broke up into small groups`)}
      {row(<circle cx="11" cy="6" r="5" fill="none" stroke="var(--color-lamp)" strokeWidth="1.5" strokeDasharray="2 2" />, `${TRUTH_LABEL.UNPLOTTED}`)}
      {row(<line x1="0" y1="6" x2="22" y2="6" stroke="var(--color-paper)" strokeOpacity="0.4" strokeWidth="2" />, 'No record either way')}
    </KeyFold>
  );
}

function Feature({ f, quiet, labelAt, at, cross, zoom, radiusPx, rangePx = 0, scatter = 0, north = 0, onSheet = false }: { onSheet?: boolean; f: MapFeature; quiet?: boolean; labelAt?: LabelAt; at: (p: GeoPoint) => [number, number]; cross: [number, number]; zoom: number; radiusPx: number; rangePx?: number; scatter?: number; north?: number }) {
  const color = COLOR[f.allegiance];
  const dash = f.allegiance === 'NOTIONAL' ? '5 3' : DASH[f.confidence];
  const query = f.confidence === 'SUSPECTED' ? ' ?' : '';
  const label = (x: number, y: number, anchor: 'start' | 'middle' = 'start', size = 12) => {
    if (quiet) return null;
    // Placed by the chart, clear of the other lettering (see labels.ts).
    if (labelAt)
      return (
        <text x={labelAt.x} y={labelAt.y} textAnchor={labelAt.anchor} fontSize={size} fill={color} style={onSheet ? ON_SHEET : HALO} data-ink="plot">
          {f.label + query}
        </text>
      );
    // Keep the label clear of the reticle when this feature is the target.
    const under = Math.abs(x - cross[0]) < 60 && Math.abs(y - cross[1]) < 30;
    return (
      <text x={under ? cross[0] + 24 : x} y={under ? cross[1] + 30 : y} textAnchor={under ? 'start' : anchor} fontSize={size} fill={color} style={onSheet ? ON_SHEET : HALO} data-ink="plot">
        {f.label + query}
      </text>
    );
  };

  if (f.kind === 'WORKS' && f.work) {
    const nets = f.paths?.map((line) => line.map(at));
    const pts = f.path ? f.path.map(at) : f.position ? [at(f.position)] : (nets?.flat() ?? []);
    if (pts.length === 0) return null;
    // A flooded valley or a net of hedges is lettered at its middle, not at a corner of its outline.
    const area = !!nets || (f.work.kind === 'INUNDATION' && pts.length > 2);
    const mid: [number, number] = area ? [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length] : pts[Math.floor(pts.length / 2)]!;
    const fade = f.confidence === 'SUSPECTED' ? 0.6 : f.confidence === 'PROBABLE' ? 0.82 : 1;
    // A work is named once the chart is close enough to tell it from its neighbours.
    const named = zoom >= 1.2 || !!labelAt;
    return (
      <g>
        <WorkMark work={f.work} points={pts} nets={nets} radiusPx={radiusPx} rangePx={rangePx} color={color} seed={f.featureId} opacity={fade} dash={f.confidence === 'SUSPECTED' ? '2 3' : undefined} north={north} />
        {named && label(mid[0] + 8, mid[1] - 8, 'start', 10.5)}
      </g>
    );
  }

  if ((f.kind === 'ROUTE' || f.kind === 'FRONT') && f.path) {
    const pts = f.path.map(at);
    const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
    const mid = pts[Math.floor(pts.length / 2)]!;
    if (f.kind === 'FRONT') {
      return (
        <g>
          <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
          {frontTeeth(pts).map(([x, y, a], i) => (
            <path key={i} d="M-7 0L7 0L0 -9Z" fill={color} transform={`translate(${x} ${y}) rotate(${a})`} />
          ))}
          {label(mid[0] + 14, mid[1] + 4)}
        </g>
      );
    }
    const end = pts.at(-1)!;
    const prev = pts.at(-2)!;
    const heading = (Math.atan2(end[1] - prev[1], end[0] - prev[0]) * 180) / Math.PI;
    return (
      <g>
        <path d={d} fill="none" stroke={color} strokeWidth={f.allegiance === 'NEUTRAL' ? 1.5 : 2} strokeDasharray={f.allegiance === 'NEUTRAL' ? undefined : dash ?? '10 5'} strokeLinejoin="round" strokeOpacity="0.9" />
        {/* The way it runs, said all along the line and not only at its end */}
        {f.allegiance !== 'NEUTRAL' &&
          frontTeeth(pts, 58)
            .filter(([x, y]) => Math.hypot(x - end[0], y - end[1]) > 22)
            .map(([x, y, a], i) => <path key={i} d="M-4 -4.5L1 0L-4 4.5" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})`} />)}
        {f.allegiance !== 'NEUTRAL' && <path d="M0 0L-11 -5L-11 5Z" fill={color} transform={`translate(${end[0]} ${end[1]}) rotate(${heading})`} />}
        {zoom >= 1.4 && label(mid[0] + 8, mid[1] - 8, 'start', 11)}
      </g>
    );
  }

  if (!f.position) return null;
  const [x, y] = at(f.position);

  switch (f.kind) {
    case 'HERD': {
      const r = Math.max(16, radiusPx) * (1 + 0.75 * scatter);
      return <HerdCloud f={f} x={x} y={y} radiusPx={radiusPx} color={color} dash={dash} scatter={scatter} label={label(x, y - r - 7, 'middle')} />;
    }
    case 'ZONE':
      return (
        <g style={{ color }}>
          <circle cx={x} cy={y} r={radiusPx} fill="url(#hatch)" stroke={color} strokeWidth="1.5" strokeDasharray={dash ?? '3 5'} strokeOpacity="0.8" />
          {label(x, y - radiusPx - 7, 'middle')}
        </g>
      );
    case 'BEACH':
      return (
        <g>
          <rect x={x - 9} y={y - 3} width="18" height="6" fill={color} />
          {zoom >= 2.2 && label(x, y - 9, 'middle', 11)}
        </g>
      );
    case 'UNIT':
      return (
        <g>
          <rect x={x - 14} y={y - 9} width="28" height="18" fill="var(--color-sea)" fillOpacity="0.85" stroke={color} strokeWidth="2" strokeDasharray={dash} />
          <path d={`M${x - 14} ${y - 9}L${x + 14} ${y + 9}M${x - 14} ${y + 9}L${x + 14} ${y - 9}`} stroke={color} strokeWidth="1" strokeOpacity="0.6" />
          {label(x + 19, y + 4)}
        </g>
      );
    default:
      return (
        <g>
          <rect x={x - 5} y={y - 5} width="10" height="10" transform={`rotate(45 ${x} ${y})`} fill="var(--color-sea)" stroke={color} strokeWidth="2" strokeDasharray={dash} />
          {label(x + 11, y + 4)}
        </g>
      );
  }
}

/** Cold-front teeth: evenly spaced along the line, pointing the way it travels (east). */
function frontTeeth(pts: [number, number][], spacing = 34): [number, number, number][] {
  const out: [number, number, number][] = [];
  let carry = spacing / 2;
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i - 1]!;
    const [x2, y2] = pts[i]!;
    const len = Math.hypot(x2 - x1, y2 - y1);
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    let d = carry;
    for (; d < len; d += spacing) out.push([x1 + ((x2 - x1) * d) / len, y1 + ((y2 - y1) * d) / len, angle]);
    carry = d - len;
  }
  return out;
}

/** Lamp-coloured halo on what the sentence is about. */
function FocusMark({ f, at, radiusPx }: { f: MapFeature; at: (p: GeoPoint) => [number, number]; radiusPx: number }) {
  if (f.path) {
    const d = f.path.map(at).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
    return <path d={d} fill="none" stroke="var(--color-lamp)" strokeWidth="11" strokeOpacity="0.3" strokeLinecap="round" strokeLinejoin="round" className="focus-pulse" />;
  }
  if (!f.position) return null;
  const [x, y] = at(f.position);
  return <circle cx={x} cy={y} r={Math.max(24, radiusPx + 8)} fill="var(--color-lamp)" fillOpacity="0.16" stroke="var(--color-lamp)" strokeOpacity="0.55" strokeWidth="1.2" className="focus-pulse" />;
}

/** A few specks for the legend: a herd, gathered or spread out. */
function HerdGlyph({ spread = false }: { spread?: boolean }) {
  const pts = spread ? [[2, 2], [8, 9], [13, 3], [20, 10], [17, 6]] : [[7, 5], [10, 7], [12, 4], [14, 7], [11, 9]];
  return (
    <g fill={spread ? 'var(--color-lamp)' : 'var(--color-enemy)'}>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" />
      ))}
    </g>
  );
}

const BASIS_WORD = { OBSERVED: 'As reported', FORECAST: 'Forecast', SEASONAL: 'Usual for the season' } as const;

/** What weather is on the chart, and when it is for: a loop shows which of its frames is up. */
function WeatherCaption({ picture, frame }: { picture: WeatherPicture; frame: number }) {
  return (
    <div className="hud-panel px-2.5! py-1.5! font-type text-paper">
      <div className="flex items-baseline gap-2 text-xs">
        <span className="font-slab tracking-[0.12em] uppercase" style={{ color: 'var(--color-role-weather)' }}>
          Weather
        </span>
        <span className="text-paper-dim">{BASIS_WORD[picture.basis]}</span>
      </div>
      <div className="text-sm leading-tight">{picture.title}</div>
      <div className="mt-1 flex items-center gap-2 text-xs text-lamp tabular-nums">
        {picture.frames.length > 1 && (
          <span className="flex gap-0.5" aria-hidden="true">
            {picture.frames.map((_, i) => (
              <span key={i} className={`h-1.5 w-4 ${i === frame ? 'bg-lamp' : 'bg-rule'}`} />
            ))}
          </span>
        )}
        {picture.frames[frame]?.label}
      </div>
    </div>
  );
}

function Legend({ light, attribution, herd = false, weather, works = [], other, plotted, document = false }: { /** Day, half-light or night at the hour of the briefing, when its time says: the chart is dimmed for the last two. */ light?: 'DAY' | 'DUSK' | 'NIGHT'; /** The briefing is a document read aloud: the chart is not a battle's, so it lists only what it plots. */ document?: boolean; attribution?: string; /** The allegiances on this briefing's chart: with `other` set, rows for those not plotted are left out. */ plotted?: Set<Allegiance>; herd?: boolean; /** What the party plotted as ENEMY is called, when not "enemy". */ other?: string; weather?: WeatherKind[]; works?: NonNullable<MapFeature['work']>[] }) {
  const workKinds = workKeys(works);
  const sheets = [...new Set(works.flatMap((w) => (w.basis === 'SURVEYED' && w.tracedFrom ? [w.tracedFrom] : [])))];
  const drawn = works.some((w) => w.basis === 'RECONSTRUCTED');
  const row = (color: string, text: string, dash?: string) => (
    <li className="flex items-center gap-2">
      <svg width="22" height="8" aria-hidden="true">
        <line x1="0" y1="4" x2="22" y2="4" stroke={color} strokeWidth="2" strokeDasharray={dash} />
      </svg>
      {text}
    </li>
  );
  return (
    <KeyFold>
      {row('var(--color-friendly)', document ? 'Own side: offices and seats' : 'Own forces')}
      {document && plotted?.has('NEUTRAL') && row('var(--color-neutral)', 'As the document gives it: places and figures')}
      {/* A briefing that names its other side is not a battle's: it lists only what its chart plots. */}
      {(!(other || document) || plotted?.has('ENEMY')) && row('var(--color-enemy)', `${other ?? 'Enemy'}, located`)}
      {(!(other || document) || plotted?.has('ENEMY')) && row('var(--color-enemy)', `${other ?? 'Enemy'}, probable`, '7 4')}
      {(!(other || document) || plotted?.has('ENEMY')) && row('var(--color-enemy)', `${other ?? 'Enemy'}, unconfirmed`, '2 4')}
      {(!(other || document) || plotted?.has('NOTIONAL')) && row('var(--color-notional)', 'Notional (cover plan)', '5 3')}
      {herd && (
        <li className="flex items-center gap-2">
          <svg width="22" height="12" aria-hidden="true">
            <HerdGlyph />
          </svg>
          Animals: where they may be
        </li>
      )}
      {workKinds.length > 0 && (
        <li className="grid max-w-[17rem] grid-cols-2 gap-x-2 gap-y-0.5 py-0.5">
          {workKinds.map(({ key, kind, state, word }) => (
            <span key={key} className={`flex items-center gap-1.5 whitespace-nowrap ${word.length > 12 ? 'col-span-2' : ''}`}>
              <WorkGlyph kind={kind} state={state} color="var(--color-paper-dim)" />
              {word}
            </span>
          ))}
        </li>
      )}
      {sheets.length > 0 && <li className="max-w-[17rem] text-[0.62rem] leading-tight opacity-80">Works traced from: {sheets.join('; ')}.</li>}
      {drawn && <li className="max-w-[17rem] text-[0.62rem] leading-tight opacity-80">{sheets.length > 0 ? 'Other works run' : 'Works run'} by the places the sources name. Their trace between those places is a reconstruction.</li>}
      {weather?.map((kind) => (
        <li key={kind} className="flex items-center gap-2">
          <svg width="22" height="12" aria-hidden="true">
            <WeatherRamp kind={kind} />
          </svg>
          {WEATHER_WORD[kind]}
          {kind === 'RAIN' || kind === 'STORM' || kind === 'SNOW' || kind === 'CLOUD' || kind === 'DUST' ? ': light to heavy' : ''}
        </li>
      ))}
      {weather && <li className="max-w-[17rem] text-[0.62rem] leading-tight opacity-80">Weather is drawn from what was reported. Its outline is a reconstruction.</li>}
      {light && light !== 'DAY' && <li className="max-w-[17rem] text-[0.62rem] leading-tight opacity-80">{light === 'NIGHT' ? 'Night at this hour: the chart is dimmed.' : 'Half-light at this hour: the chart is dimmed a little.'}</li>}
      {attribution && <li className="max-w-[17rem] pt-1 text-[0.62rem] leading-tight opacity-80">{attribution}</li>}
    </KeyFold>
  );
}
