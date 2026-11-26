import type { BriefingNode, GeoPoint, Gesture, MapFeature, MapRef, MapState, SentenceBeat } from '../types/briefing';

/**
 * Staging helpers: turn a node's per-sentence beats into what a skin needs to
 * draw. Pure and presentation-agnostic: no pixels, no colours, no motion.
 */

export interface ResolvedRef {
  /** One point for a place; the whole path for a ROUTE or FRONT feature. */
  points: GeoPoint[];
  label: string;
  /** Set when the ref names a plotted feature (which already carries its own label). */
  featureId?: string;
}

export function resolveRef(ref: MapRef, features: readonly MapFeature[]): ResolvedRef | undefined {
  if ('featureId' in ref) {
    const f = features.find((x) => x.featureId === ref.featureId);
    if (!f) return undefined;
    const points = f.path ?? (f.position ? [f.position] : []);
    return points.length ? { points, label: f.label, featureId: f.featureId } : undefined;
  }
  return { points: [{ lat: ref.lat, lon: ref.lon }], label: ref.label };
}

export interface Stage {
  /** Sentence this stage is for, or -1 when the node is shown as a whole. */
  sentenceIndex: number;
  beat: SentenceBeat | undefined;
  /** The beat before it in the same node: skins may leave its marks fading on the map. */
  previous: SentenceBeat | undefined;
  /** The node's map state with the beat's frame applied and the pointer on what is being shown. */
  mapState: MapState;
  /** Whether the pointer (`mapState.crosshairTarget`) means anything for this sentence; skins hide it when not. */
  pointer: boolean;
}

/** A gesture and whatever follows it (`then`), in the order they are played. */
export function gestureChain(g: Gesture | undefined): Gesture[] {
  const chain: Gesture[] = [];
  for (let step = g; step && chain.length < 3; step = step.then) chain.push(step);
  return chain;
}

/** Every place a gesture names: its refs, each flow's places and its mover, then the same for what follows it. */
export function gestureRefs(g: Gesture | undefined): MapRef[] {
  return gestureChain(g).flatMap((step) => [...step.refs, ...(step.flows ?? []).flat(), ...(step.mover ? [{ featureId: step.mover }] : [])]);
}

/**
 * The unplotted places a gesture names aloud, for a skin to letter beside its
 * mark: every place it refers to, but for the places a MOVE only passes
 * through, which shape its track and are not what the sentence names.
 */
export function namedPlaces(g: Gesture | undefined): (GeoPoint & { label: string })[] {
  return gestureChain(g).flatMap((step) =>
    [...step.refs, ...(step.flows ?? []).flat()].flatMap((r, i) => ('featureId' in r || (step.kind === 'MOVE' && i > 0 && i < step.refs.length - 1) ? [] : [r])),
  );
}

/**
 * True when the beat is about one place as it stands now, so a pointer on it
 * says something: one focused feature, or a tap or a ring on one place. A
 * movement, a message, a comparison of places, a paper on the table or a
 * sentence about the past has no one place to point at.
 */
function pointsAtOnePlace(beat: SentenceBeat): boolean {
  const g = beat.gesture;
  if (!g) return beat.focus?.length === 1;
  if (g.earlier || g.then) return false;
  return (g.kind === 'POINT' || g.kind === 'CIRCLE') && g.refs.length === 1 && (beat.focus?.length ?? 0) <= 1;
}

/** What to show while sentence `sentenceIndex` of `node` is spoken (-1 or out of range: the node at rest). */
export function stageFor(node: BriefingNode, sentenceIndex: number, features: readonly MapFeature[]): Stage {
  const beat = sentenceIndex >= 0 ? node.beats?.[sentenceIndex] : undefined;
  if (!beat) return { sentenceIndex: -1, beat: undefined, previous: undefined, mapState: node.mapState, pointer: true };

  const first = beat.gesture?.refs[0] ?? beat.gesture?.flows?.[0]?.at(-1);
  const pointed = (first && resolveRef(first, features)) || (beat.focus?.[0] ? resolveRef({ featureId: beat.focus[0] }, features) : undefined);
  const at = pointed?.points[Math.floor((pointed.points.length - 1) / 2)];
  return {
    sentenceIndex,
    beat,
    previous: sentenceIndex > 0 ? node.beats?.[sentenceIndex - 1] : undefined,
    pointer: pointsAtOnePlace(beat),
    mapState: {
      ...node.mapState,
      center: beat.frame?.center ?? node.mapState.center,
      zoom: beat.frame?.zoom ?? node.mapState.zoom,
      crosshairTarget: pointed && at ? { ...at, label: pointed.label } : node.mapState.crosshairTarget,
    },
  };
}

/** True when every node of the briefing has been staged sentence by sentence. */
export function isStaged(node: BriefingNode): boolean {
  return Array.isArray(node.beats) && node.beats.length > 0;
}
