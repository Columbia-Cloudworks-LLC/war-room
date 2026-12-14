/**
 * Data layer contract for the War Room briefing player.
 *
 * Everything in this file is presentation-agnostic: no React, no colours, no
 * pixel values. A corpus file (public/corpus/*.json) is one `FactionBriefing`;
 * skins under src/components/skins/ decide how it looks and sounds.
 */

// ---------------------------------------------------------------------------
// Primitives
// ---------------------------------------------------------------------------

/**
 * Degrees. A longitude west of 180 may be written past it (164 W as 196, up to but not including 360), so that a
 * path on a polar sheet never has to cross the 180th meridian: everything that interpolates between two
 * points does so in these numbers.
 */
export interface GeoPoint {
  lat: number;
  lon: number;
}

export const ADVISOR_ROLES = ['INTEL', 'LOGISTICS', 'OPS', 'WEATHER'] as const;
export type AdvisorRole = (typeof ADVISOR_ROLES)[number];

export const SPEAKER_GENDERS = ['MALE', 'FEMALE'] as const;
export type SpeakerGender = (typeof SPEAKER_GENDERS)[number];

/** Coarse age of a voice. Advisors map onto it from `speaker.age` via `ageBand`. */
export const AGE_BANDS = ['YOUNG', 'MIDDLE', 'SENIOR'] as const;
export type AgeBand = (typeof AGE_BANDS)[number];

/** Under 35 is YOUNG, 35 to 54 MIDDLE, 55 and over SENIOR. */
export function ageBand(age: number): AgeBand {
  return age < 35 ? 'YOUNG' : age < 55 ? 'MIDDLE' : 'SENIOR';
}

/** How well the documentary record supports the briefing as written. */
export const CONFIDENCE_TIERS = [
  'TIER_1_DOCUMENTED', // minutes, diaries or signals survive for this meeting
  'TIER_2_RECONSTRUCTED', // well-sourced event, dialogue reconstructed
  'TIER_3_CONTESTED', // sources disagree on material points
  'TIER_4_SPECULATIVE', // too little survives: built from fragments, finds and readings, every inference marked
  'TIER_5_LEGENDARY', // epic tradition, not record: every statement is what a named ancient text tells
] as const;
export type HistoricalConfidenceTier = (typeof CONFIDENCE_TIERS)[number];

export const OVERLAY_TYPES = [
  'NONE',
  'WEATHER',
  'ENEMY_DISPOSITIONS',
  'DECEPTION',
  'SEA_LANES',
  'HARBOUR_WORKS',
  'FIELD_WORKS',
  'STATISTICS', // figures a document tables by country or district, plotted where each applies
] as const;
export type OverlayType = (typeof OVERLAY_TYPES)[number];

/** Basemaps a skin knows how to draw. Add an id here when you add geometry. */
export const THEATER_IDS = ['ENGLISH_CHANNEL', 'BELGIAN_BRABANT', 'SOUTHERN_PENNSYLVANIA', 'APULIA', 'WA_WHEATBELT', 'GUADALCANAL', 'SOLOMON_ISLANDS', 'CENTRAL_EUROPE', 'EASTERN_FRONT', 'SOUTHERN_RUSSIA', 'DON_VOLGA', 'STALINGRAD', 'ZULULAND_BORDER', 'VERDUN', 'CARMEL_RIDGE', 'SUMER', 'TOLLENSE_VALLEY', 'ITALIA', 'TROAD', 'NORMANDY_COAST', 'NORTH_CHINA_FRONTIER',
  'ROSS_BARRIER_TO_POLE',
  'OCCUPIED_EUROPE',
  'WESTERN_PACIFIC',
  'HIROSHIMA_BAY',
  'NORTHERN_KYUSHU',
] as const;
export type TheaterId = (typeof THEATER_IDS)[number];

// ---------------------------------------------------------------------------
// Sources
// ---------------------------------------------------------------------------

/**
 * What kind of document a source is. Risky claims (numbers, clock times,
 * motives, who knew what) need a PRIMARY, OFFICIAL_HISTORY, ACADEMIC or
 * INSTITUTIONAL source, or two independent SECONDARY ones.
 */
export const SOURCE_KINDS = [
  'PRIMARY', // contemporary documents, ancient authors, dispatches, war diaries
  'OFFICIAL_HISTORY', // government-commissioned histories (US Army Green Books, Stacey, ...)
  'ACADEMIC', // peer-reviewed or university-press work readable online
  'INSTITUTIONAL', // museums, national park services, archives, naval history commands
  'SECONDARY', // reputable secondary sites that cite their own sources
] as const;
export type SourceKind = (typeof SOURCE_KINDS)[number];

/** A free online document the briefing rests on. */
export interface Source {
  sourceId: string;
  title: string;
  /** Free to read online. Paywalled or purchase-only sources are not allowed. */
  url: string;
  publisher: string;
  kind: SourceKind;
}

/**
 * Who goes beyond what the sources themselves say:
 *   SCHOLAR  a named scholar's or excavator's published reading or reconstruction,
 *            cited to them (the sources do not say it; they do)
 *   PROJECT  this project's own inference from sourced facts, where nobody has
 *            published one. Allowed only in a TIER_4_SPECULATIVE or TIER_5_LEGENDARY battle.
 */
export const INFERENCE_SOURCES = ['SCHOLAR', 'PROJECT'] as const;
export type InferenceSource = (typeof INFERENCE_SOURCES)[number];

/**
 * Marks an element as inference rather than record. `note` says, in a sentence
 * for the reader, whose reading it is or what it is inferred from. Skins must
 * show the mark wherever they show the element.
 */
export interface Inference {
  by: InferenceSource;
  note: string;
}

/** Every factual element of a briefing names the sources that support it. */
export interface Cited {
  /** Ids from `FactionBriefing.sources`; at least one. */
  sourceIds: string[];
  /**
   * Present when the element as a whole is inference. The `sourceIds` then cite
   * the reading (SCHOLAR) or the facts it is inferred from (PROJECT).
   */
  inference?: Inference;
}

// ---------------------------------------------------------------------------
// Battle manifest (public/corpus/manifest.json is BattleManifest[])
// ---------------------------------------------------------------------------

export interface FactionRef {
  factionId: string;
  factionName: string;
  /** File name inside public/corpus/. */
  briefingFile: string;
}

/**
 * One belligerent on a scenario card: a side with a briefing (`factionId`) or
 * one without (the enemy of a one-briefing battle). Generated by
 * `npm run make:sides` from each briefing's `flag` and research/opponents.json.
 */
export interface BattleSide {
  name: string;
  /** Matches a `FactionRef` when this side can be played. */
  factionId?: string;
  flag: Omit<FactionFlag, 'sourceIds'>;
}

export interface BattleManifest {
  battleId: string;
  /** What the decision is, without its date: the scenario screen shows `date` beside it. */
  title: string;
  /** ISO 8601 local date-time of the decision moment, e.g. 1944-06-05T04:15. */
  date: string;
  coordinates: GeoPoint;
  historicalConfidenceTier: HistoricalConfidenceTier;
  /**
   * The date is a scholarly estimate ("c. 1457 BC"): `date` then carries the
   * year alone ("-1456") and skins print it with "c.".
   */
  dateApproximate?: boolean;
  availableFactions: FactionRef[];
  /**
   * Every belligerent with a flag, in the order their flags cross the card,
   * left to right. One entry means a one-nation affair (the Emu War).
   * Written by `npm run make:sides`; never edited by hand.
   */
  sides?: BattleSide[];
}

// ---------------------------------------------------------------------------
// Faction briefing
// ---------------------------------------------------------------------------

export interface AdvisorProfile extends Cited {
  role: AdvisorRole;
  rank: string;
  name: string;
  /** Appointment as it would appear on a door, e.g. "Chief Meteorological Officer, SHAEF". */
  post: string;
  /**
   * Who the real person was, so casting can pick a voice like theirs. Facts,
   * so they need a dossier claim (birthplace, birth year) like anything else;
   * the advisor's `sourceIds` cover them.
   */
  speaker: SpeakerTraits;
  /** A real likeness from an archive; skins draw a plain silhouette without one. */
  portrait?: Portrait;
  /**
   * This "advisor" is a document read aloud (the minutes of a meeting), not a person: `name` is
   * what the document is called, `post` what it is, and `speaker` is a staging choice of voice,
   * which skins say. Each of its nodes names in `records` the person whose words it sets down.
   */
  document?: boolean;
}

/** The person whose words or position a document's passage sets down (`BriefingNode.records`). */
export interface RecordedPerson extends Cited {
  rank: string;
  name: string;
  /** Office on the date, as on a door. */
  post: string;
  portrait?: Portrait;
}

/**
 * A likeness of a real person. Normally a photograph, painting, print, bust or
 * coin from an archive, under the same rules as an ARCHIVAL exhibit: public
 * domain or openly licensed, and cited to a dossier claim quoting the
 * catalogue record. Where the identification is disputed, the best-accepted
 * likeness is used and `identification` says so. Only where no rendition of
 * any kind exists is one generated (`generated`); skins mark it as AI-made.
 */
export interface Portrait extends Cited {
  /** For a generated likeness `pageUrl` may be omitted and `credit` names the model. */
  image: Omit<ExhibitImage, 'pageUrl'> & { pageUrl?: string };
  /** Only when the sitter's identity is uncertain, e.g. "Traditionally identified as Hannibal; disputed." */
  identification?: string;
  /**
   * Present when the image is AI-made: normally only when no likeness of any
   * kind survives, or where the project owner supplies one in place of a
   * disputed rendition (Hannibal). `basis` says what the image was made from
   * (sourced age, rank, origin) and what in it is unsourced; `sourceIds` cite those facts.
   */
  generated?: { model: string; basis: string };
  /** When the likeness was made, e.g. "1864" or "about 1942". */
  dated: string;
  /**
   * Head and shoulders, as fractions of the image's width and height from its
   * top left, in the proportion 4 wide to 5 high (in pixels). Skins show this
   * box; the file itself stays the archive's whole image. Omit when the image
   * is already a 4:5 head and shoulders.
   */
  crop?: { x: number; y: number; w: number; h: number };
}

/** The person the user plays. Their appointment is `FactionBriefing.commanderTitle`. */
export interface CommanderProfile extends Cited {
  rank: string;
  name: string;
  portrait?: Portrait;
}

/**
 * The national flag in use on the decision date. Ancient states had none; where
 * the project owner chooses a modern emblem for one (Cannae), `name` says it is
 * modern and unofficial.
 */
export interface FactionFlag extends Cited {
  /** e.g. "Second national flag of the Confederate States (adopted 1 May 1863)". */
  name: string;
  image: ExhibitImage;
}

export interface SpeakerTraits {
  gender: SpeakerGender;
  /**
   * BCP-47 tag for how they spoke, as specific as the sources allow: from
   * where they were born and raised, e.g. "en-GB" (England), "en-GB-scotland",
   * "en-US", "de-DE". Casting prefers an exact match, then the same region,
   * then the same language.
   */
  accent: string;
  /** Whole years at the decision moment, from the birth year. */
  age: number;
  /**
   * Accent and age (and, for an unnamed role, gender) are staging assumptions,
   * not sourced facts. In a TIER_4_SPECULATIVE briefing the speaker is an
   * unnamed role, not a recorded person; in a TIER_5_LEGENDARY one (the
   * briefing has `legend`) a named figure of the tradition whose age no text gives.
   */
  assumed?: boolean;
}

export interface KeywordAnchor {
  anchorId: string;
  /** Must appear verbatim in the owning node's `transcript`. */
  triggerTerm: string;
  targetAdvisorRole: AdvisorRole;
  targetNodeId: string;
}

export interface MapState {
  center: GeoPoint;
  /** 1 = whole theater in frame. Skins clamp to their own limits. */
  zoom: number;
  overlayType: OverlayType;
  crosshairTarget: GeoPoint & { label: string };
}

export interface BriefingNode extends Cited {
  nodeId: string;
  /** null only for the root node. Used for the "step back" path. */
  parentId: string | null;
  advisorRole: AdvisorRole;
  title: string;
  /** One-line gist shown in the inquiry trail and node lists. */
  summaryText: string;
  /** What the advisor says. Spoken aloud and shown in the transcript panel. */
  transcript: string;
  mapState: MapState;
  keywordAnchors: KeywordAnchor[];
  /**
   * Sentences of `transcript` (0-based, as `splitSentences` cuts them) that are
   * inference rather than record, and whose. Skins mark them in the transcript.
   * What each rests on is in the node's `sourceIds` and the `editorialNote`.
   */
  inferred?: { sentence: number; by: InferenceSource }[];
  /**
   * Only on a node of a `document` advisor: whose words this passage of the document records.
   * Skins head the report with this person and say the document is speaking, not they.
   * The portrait is written by `npm run stage` from research/<id>/portraits.json (`records`).
   */
  records?: RecordedPerson;
  /**
   * What the advisor shows while speaking: exactly one beat per sentence of
   * `transcript`, in order (sentences as `splitSentences` cuts them). Optional
   * per node, but a node that has beats has one for every sentence.
   */
  beats?: SentenceBeat[];
}

// ---------------------------------------------------------------------------
// Staging: what is shown while each sentence is spoken
// ---------------------------------------------------------------------------

/**
 * A place a beat refers to: a plotted feature, or a named point that is not
 * plotted (a hill, a town, a road junction; coordinates from the gazetteer).
 */
export type MapRef = { featureId: string } | (GeoPoint & { label: string });

/**
 * What the advisor does at the map, as a hand or a pencil would:
 *   POINT   taps each place named                       (1 or more refs)
 *   CIRCLE  rings an area                               (1 ref, `radiusKm`)
 *   SWEEP   moves from the first place to the second:   (2 or more refs)
 *           a march, a threat, "from here to there"
 *   TRACE   runs along a line: a road, a ridge, a front (2 or more refs, or 1 ROUTE/FRONT feature)
 *   SPAN    measures between two places; skins show the distance (2 refs)
 *   SCATTER a herd breaks into small groups and runs     (1 HERD feature)
 *           Fog of war: only where the speaker has seen it happen.
 *   MIGRATE animals on the move across their range:      (`flows`; refs optional:
 *           each flow runs from where they come from,      places the flows lead to,
 *           through the places it passes, to where they    ringed)
 *           go. A habitual seasonal movement, not a march; the route is only as
 *           exact as the sources that name its ends.
 *   MOVE    a force travels: its marker runs from the    (2 or more refs: start, the
 *           first place through the others to the last.   places it passed, end; or 1
 *           The places are sourced; the track between     ROUTE feature. `leg`, `mover`,
 *           them is not, and skins draw it as approximate. `side`)
 *   SIGNAL  word is sent: an order, a report, a sighting. (2 refs: sender, receiver;
 *           It travels from the sender to the receiver.    or 1: where it was received,
 *                                                          when the sender is not sourced)
 */
export const GESTURE_KINDS = ['POINT', 'CIRCLE', 'SWEEP', 'TRACE', 'SPAN', 'SCATTER', 'MIGRATE', 'MOVE', 'SIGNAL'] as const;
export type GestureKind = (typeof GESTURE_KINDS)[number];

/**
 * How far a MOVE got:
 *   ARRIVED   it reached the last place (the default)
 *   BOUND     it has set out for the last place and is not there yet: the marker
 *             leaves the start, and the rest of the track is shown as intent
 *   RECALLED  it set out for the last place, was ordered back on the way and
 *             returned to the start; skins show the order reaching it
 * Where along the track a BOUND or RECALLED force stood is not claimed.
 */
export const MOVE_LEGS = ['ARRIVED', 'BOUND', 'RECALLED'] as const;
export type MoveLeg = (typeof MOVE_LEGS)[number];

export interface Gesture {
  kind: GestureKind;
  refs: MapRef[];
  /** CIRCLE only. */
  radiusKm?: number;
  /** MIGRATE only: one or more paths, each 2 or more places from start to end. */
  flows?: MapRef[][];
  /** A few words pencilled beside the gesture, e.g. "Sixth Corps, 32 miles". */
  note?: string;
  /** MOVE only. Absent = ARRIVED. */
  leg?: MoveLeg;
  /** MOVE only: the plotted feature that moves; its symbol travels and it gives the side. */
  mover?: string;
  /** MOVE and SIGNAL: whose force or whose message it is, when no `mover` says. Absent = FRIENDLY. */
  side?: Allegiance;
  /**
   * The gesture tells of something before the moment of the briefing. The value
   * is when, in the sentence's own words ("October", "last night"); skins tag
   * the mark with it and draw it apart from what is happening now.
   */
  earlier?: string;
  /**
   * What the sentence tells next: a second gesture played after this one
   * ("was ordered back; he sailed again this afternoon"). At most three in a row.
   */
  then?: Gesture;
}

/**
 * The visual for one sentence. Beats are stateless: each says everything that
 * is shown while its sentence is spoken, so a skin can jump to any sentence.
 * Continuity comes from consecutive beats naming the same exhibit or frame.
 * A beat shows only what its own sentence is about: a sentence about the past
 * marks its gesture `earlier` and does not `focus` where a unit stands now.
 * Every beat has at least one of `focus`, `gesture`, `exhibit` or `weather`.
 * Fog of war applies: a beat may show only what the speaker could show then.
 */
export interface SentenceBeat {
  /** Plotted features the sentence is about (must be visible on the node's overlay). */
  focus?: string[];
  gesture?: Gesture;
  /** Reframe the map for this sentence. Absent = the node's `mapState` framing. */
  frame?: { center: GeoPoint; zoom: number };
  /** An exhibit laid on the table. `highlight` picks lines (NOTE), rows (TABLE) or marks (DIAGRAM), from 0. */
  exhibit?: { exhibitId: string; highlight?: number[] };
  /** Georeferenced MAP exhibits drawn under the plots in place of the plain chart (several when the ground spans more than one sheet). */
  underlay?: string[];
  /**
   * Weather laid over the chart while the sentence speaks of it. Without
   * `frame` a picture of several frames plays through them in order, as a
   * loop; with it the picture holds on that frame (from 0).
   */
  weather?: { weatherId: string; frame?: number };
}

// ---------------------------------------------------------------------------
// Weather: what the sky and the ground were doing, and where
// ---------------------------------------------------------------------------

/**
 *   RAIN   rain                          STORM  rain with thunder
 *   CLOUD  cloud cover                   FOG    fog or mist
 *   WIND   wind worth remarking on       DUST   dust carried on the wind
 *   MUD    ground soaked or boggy        HEAT   heat or drought
 *   SNOW   falling or driving snow       FAIR   a spell of fair weather: a break, an interval
 */
export const WEATHER_KINDS = ['RAIN', 'STORM', 'SNOW', 'CLOUD', 'FOG', 'WIND', 'DUST', 'MUD', 'HEAT', 'FAIR'] as const;
export type WeatherKind = (typeof WEATHER_KINDS)[number];

export const WEATHER_INTENSITIES = ['LIGHT', 'MODERATE', 'HEAVY'] as const;
export type WeatherIntensity = (typeof WEATHER_INTENSITIES)[number];

/**
 * What a weather picture rests on:
 *   OBSERVED  reported as happening, or as having just happened
 *   FORECAST  expected by the speaker; it may not come to pass
 *   SEASONAL  what the season usually brings there (the autumn rains)
 */
export const WEATHER_BASES = ['OBSERVED', 'FORECAST', 'SEASONAL'] as const;
export type WeatherBasis = (typeof WEATHER_BASES)[number];

/**
 * One body of weather. It lies either around a point (`position` and
 * `radiusKm`) or along a line (`path` and `widthKm`: a front, a coast, a
 * valley). The extent is a reconstruction: sources say what the weather was
 * and name the places it touched, seldom its outline. Skins draw it soft
 * edged and say so.
 */
export interface WeatherSystem {
  /** Names the same body of weather from one frame to the next, so a skin can move it. */
  systemId: string;
  kind: WeatherKind;
  intensity: WeatherIntensity;
  position?: GeoPoint;
  radiusKm?: number;
  path?: GeoPoint[];
  widthKm?: number;
  /**
   * Compass bearing in degrees (0 north, 90 east) the weather moves towards.
   * For WIND and DUST this is the way the wind blows: a west wind is 90.
   */
  headingDeg?: number;
  /** A few words printed beside it, e.g. "Force 3 to 4" or "Cloud base 3,000 ft". */
  label?: string;
}

export interface WeatherFrame {
  /** When this frame is for, as the speaker would say it: "Tonight", "Tuesday afternoon". */
  label: string;
  /** May be empty: nothing worth remarking on. */
  systems: WeatherSystem[];
}

/**
 * The weather as one sentence (or several) describes it. One frame is a
 * still; several are steps in time that a skin plays in order, moving each
 * system from where one frame has it to where the next does.
 * Fog of war applies: a picture shows what the speaker reported or expected,
 * never what the weather went on to do.
 */
export interface WeatherPicture extends Cited {
  weatherId: string;
  /** e.g. "Forecast for Monday night and Tuesday". */
  title: string;
  basis: WeatherBasis;
  /** At least one. */
  frames: WeatherFrame[];
}

export const EXHIBIT_KINDS = ['PHOTOGRAPH', 'MAP', 'DOCUMENT', 'SKETCH'] as const;
export type ExhibitKind = (typeof EXHIBIT_KINDS)[number];

/**
 * ARCHIVAL        a real image from an archive, shown as it is (`image`)
 * RECONSTRUCTION  drawn by the skin from sourced facts (`sketch`); never passed off as a document
 */
export const EXHIBIT_PROVENANCES = ['ARCHIVAL', 'RECONSTRUCTION'] as const;
export type ExhibitProvenance = (typeof EXHIBIT_PROVENANCES)[number];

export interface ExhibitImage {
  /** Path under public/, e.g. "exhibits/gettysburg_1863/leister-house.jpg". */
  file: string;
  width: number;
  height: number;
  /** Maker and holding institution, as the archive credits it. */
  credit: string;
  /** Rights statement, e.g. "Public domain" or "CC BY-SA 4.0". Open licenses only. */
  license: string;
  /** The archive's own page for the item (free to read online). */
  pageUrl: string;
}

/**
 * Places an image on the earth with an affine fit: for pixel (x, y) from the
 * top-left corner, lon = lon[0]*x + lon[1]*y + lon[2], and likewise lat.
 */
export interface Georeference {
  lon: [number, number, number];
  lat: [number, number, number];
  /** How many control points the fit used, and their RMS misfit in metres. */
  controlPoints: number;
  rmsMetres: number;
  /**
   * The map itself inside the sheet's margins, in image pixels: [x, y, width, height] from the
   * top-left corner. Laid under the plots, only this part is shown, so a printed title or imprint
   * in the margin does not lie across the chart. Absent, the whole image is the map.
   */
  neatline?: [number, number, number, number];
  /**
   * For a sheet of the polar regions, where no affine fit in longitude and latitude holds: the fit on
   * a polar stereographic plane about the South Pole instead. For pixel (x, y), `x` and `y` give
   * kilometres on that plane from the Pole, to the right and up, with the meridian `up` running
   * straight up. `lon` and `lat` then hold only a rough fit near the sheet's middle.
   */
  polar?: { up: number; x: [number, number, number]; y: [number, number, number] };
}

/**
 * Content of a RECONSTRUCTION, drawn by the skin in a staff officer's hand:
 *   NOTE     a slip of paper: a dispatch, a list of questions
 *   TABLE    a tally or return
 *   DIAGRAM  a sketch map; marks are in real coordinates and the skin frames them
 */
export type SketchContent =
  | { form: 'NOTE'; heading?: string; lines: string[] }
  | { form: 'TABLE'; columns: string[]; rows: string[][] }
  | { form: 'DIAGRAM'; marks: DiagramMark[] };

export const DIAGRAM_SHAPES = ['POINT', 'LINE', 'ARROW', 'AREA'] as const;
export type DiagramShape = (typeof DIAGRAM_SHAPES)[number];

export interface DiagramMark {
  shape: DiagramShape;
  /** One point for POINT; two or more for LINE and ARROW; three or more for AREA. */
  points: GeoPoint[];
  label?: string;
  allegiance?: Allegiance;
}

/** Something an advisor can lay on the table: a photograph, a map, a paper, a sketch. */
export interface Exhibit extends Cited {
  exhibitId: string;
  kind: ExhibitKind;
  provenance: ExhibitProvenance;
  title: string;
  /** One or two sentences: what it is and why the advisor shows it. */
  caption: string;
  /** ARCHIVAL only: when the original was made, e.g. "1858" or "about 6 July 1863". */
  dated?: string;
  /**
   * ARCHIVAL only: true if the original was made after the decision moment.
   * Skins say so. Such an exhibit may show a place, never an outcome.
   */
  afterTheFact?: boolean;
  /** ARCHIVAL only. */
  image?: ExhibitImage;
  /** ARCHIVAL MAP only: lets a skin lay the map under the plots. */
  georeference?: Georeference;
  /** RECONSTRUCTION only. */
  sketch?: SketchContent;
}

/**
 * HERD = animals, not a formation. They hold no line and can scatter, so a
 * skin draws them as a cloud of where they may be, not as a unit symbol.
 */
export const FEATURE_KINDS = ['SITE', 'BEACH', 'UNIT', 'ROUTE', 'FRONT', 'ZONE', 'HERD', 'WORKS'] as const;
export type FeatureKind = (typeof FEATURE_KINDS)[number];

/**
 * Field works: what men dig, string and build to hold ground, and what shellfire makes of it.
 *   TRENCH         a fire trench, or the line of a position (a path)
 *   COMMUNICATION  an approach trench running back from the line (a path)
 *   WIRE           a belt of wire (a path)
 *   DUGOUTS        shelters under ground: dugouts, tunnels, assault shelters (a point, or a path along which they lie)
 *   STRONGPOINT    a closed work: a redoubt, a concreted post, a machine-gun nest (a point)
 *   BATTERY        gun emplacements (a point)
 *   FORT           a permanent fortification (a point)
 *   POST           a command post, an observation post, a dressing station (a point)
 *   CRATERS        shell-torn ground (a point and a radius)
 *   RUINS          a village or a wood destroyed (a point and a radius)
 * A defended coast adds:
 *   CASEMATE       a concreted gun emplacement (a point); `bearingDeg` is the way its embrasure looks
 *   OBSTACLES      a belt of obstacles (a path), or a field of them (a point and a radius); `obstacle` says which kind
 *   MINEFIELD      a mined belt (a path), or a mined area (a point and a radius)
 *   WALL           a seawall, an anti-tank wall (a path)
 *   DITCH          an anti-tank ditch (a path)
 *   BANK           a bank men can lie behind: a shingle bank, an embankment (a path)
 *   HEDGEROW       a hedge on its earth bank (a path, or `paths` for the net of hedges round a group of fields)
 *   INUNDATION     flooded ground (its outline as a path of three or more points, or a point and a radius)
 * A STRONGPOINT may take a radius too: the perimeter of a defended locality (a resistance nest).
 * A city bombed adds:
 *   DEVASTATION    ground laid waste or burnt out, as a survey mapped it (its outline as a path of three or more
 *                  points, or a point and a radius). In a replay it is `unbuilt` until a WRECK brings it on.
 */
export const WORK_KINDS = ['TRENCH', 'COMMUNICATION', 'WIRE', 'DUGOUTS', 'STRONGPOINT', 'BATTERY', 'FORT', 'POST', 'CRATERS', 'RUINS', 'CASEMATE', 'OBSTACLES', 'MINEFIELD', 'WALL', 'DITCH', 'BANK', 'HEDGEROW', 'INUNDATION', 'DEPOT', 'CAIRN', 'TENT', 'HUT', 'DEVASTATION'] as const;
export type WorkKind = (typeof WORK_KINDS)[number];

/**
 * What a belt of obstacles is made of. GATES: steel gates set on rollers (Element C). RAMPS: logs
 * propped to face the sea. STAKES: posts driven in at a slant, often mined. HEDGEHOGS: crossed steel
 * rails. TETRAHEDRA: pyramids of steel or concrete. POLES: posts set upright in open fields against
 * gliders. MIXED: several kinds together.
 */
export const OBSTACLE_KINDS = ['GATES', 'RAMPS', 'STAKES', 'HEDGEHOGS', 'TETRAHEDRA', 'POLES', 'MIXED'] as const;
export type ObstacleKind = (typeof OBSTACLE_KINDS)[number];

/** UNFINISHED: traced or part dug. BATTERED: broken in places by fire. LEVELLED: no longer a work, only its line in torn ground. */
export const WORK_STATES = ['INTACT', 'UNFINISHED', 'BATTERED', 'LEVELLED'] as const;
export type WorkState = (typeof WORK_STATES)[number];

/**
 * How a work's trace is known. SURVEYED: traced from a georeferenced period map, named in
 * `tracedFrom`. RECONSTRUCTED: sources name the places the work ran by, and the trace between
 * them is drawn by this project. Skins say which, wherever they draw the work.
 */
export const WORK_BASES = ['SURVEYED', 'RECONSTRUCTED'] as const;
export type WorkBasis = (typeof WORK_BASES)[number];

export interface Fieldwork {
  kind: WorkKind;
  /** Absent = INTACT. */
  state?: WorkState;
  basis: WorkBasis;
  /** SURVEYED only, and required there: the sheet, as a reader would look it up, e.g. "Plan directeur Forges, 1:20,000, March 1916". */
  tracedFrom?: string;
  /** OBSTACLES only: what the belt is made of. Absent = MIXED. */
  obstacle?: ObstacleKind;
  /**
   * CASEMATE, BATTERY, STRONGPOINT: the compass bearing its guns look along (0 north, 90 east), when a
   * source says which way they bore ("sited to fire west along the beach"). With `arcDeg` (the whole
   * width of the arc) and `rangeKm`, the skin draws the ground the guns swept.
   */
  bearingDeg?: number;
  arcDeg?: number;
  rangeKm?: number;
}

/**
 * A tidal shore: the low-water line and the high-water line of a beach, between which the sea
 * comes and goes. Where the water stands at a moment is a share of the way from the one to the
 * other (`tide`, 0 at low water, 1 at high), worked out by the author from sourced heights and
 * times. The two lines are SURVEYED from a named chart or map, or RECONSTRUCTED; skins say which.
 */
export interface Shore extends Cited {
  shoreId: string;
  /** Lettered on the foreshore when the chart is close: "Omaha: the tidal flat". */
  label?: string;
  /** Both run the same way along the beach, so that one can be faded into the other. */
  lowWater: GeoPoint[];
  highWater: GeoPoint[];
  basis: WorkBasis;
  tracedFrom?: string;
}

/** NOTIONAL = a formation that exists only in a deception plan. */
export const ALLEGIANCES = ['FRIENDLY', 'ENEMY', 'NOTIONAL', 'NEUTRAL'] as const;
export type Allegiance = (typeof ALLEGIANCES)[number];

/** How firmly the staff in the room held this plot at the decision moment. */
export const PLOT_CONFIDENCES = ['CONFIRMED', 'PROBABLE', 'SUSPECTED'] as const;
export type PlotConfidence = (typeof PLOT_CONFIDENCES)[number];

/**
 * Something plotted on the theater map. Point features set `position`;
 * ROUTE and FRONT set `path`; ZONE and HERD set `position` and `radiusKm`
 * (for a HERD: the centre of where the animals may be, and how far they range).
 * WORKS set `work`, and `path` or `position` (with `radiusKm` for CRATERS and
 * RUINS) as the work's kind needs. Like any plot they show what the room
 * believed: an enemy trench is drawn as far as it was known, at its `confidence`.
 */
export interface MapFeature extends Cited {
  featureId: string;
  kind: FeatureKind;
  label: string;
  allegiance: Allegiance;
  confidence: PlotConfidence;
  position?: GeoPoint;
  path?: GeoPoint[];
  radiusKm?: number;
  /** HERD only: how many animals were reported (sets how dense the cloud is drawn). */
  headcount?: number;
  /** WORKS only, and required there. */
  work?: Fieldwork;
  /** A HEDGEROW work only, in place of `path`: the net of hedges round a group of fields, each its own line. */
  paths?: GeoPoint[][];
  /** Overlays this feature belongs to. Empty = always visible. */
  overlays: OverlayType[];
}

export interface DecisionChoice extends Cited {
  choiceId: string;
  label: string;
  /** The case for this option as the commander would have heard it. */
  rationale: string;
  /** Exactly one choice per gate is the historical one. */
  isHistorical: boolean;
  /** What happened (historical) or the best-supported assessment (counterfactual). */
  outcome: string;
}

export interface GroundTruthItem extends Cited {
  /** What the room believed at the decision moment. */
  believed: string;
  /** What was actually the case, known only afterwards. */
  actual: string;
}

/**
 * How a plot held up once the facts were known:
 *   AS_PLOTTED  real, and where the room had it
 *   MISPLACED   real, but somewhere else (`actualPosition`)
 *   GHOST       never there: a phantom, a decoy, or a misread signal
 *   DISPERSED   real, but would not stay together: it broke into small groups (HERD only)
 */
export const PLOT_VERDICTS = ['AS_PLOTTED', 'MISPLACED', 'GHOST', 'DISPERSED'] as const;
export type PlotVerdict = (typeof PLOT_VERDICTS)[number];

export interface PlotCorrection extends Cited {
  /** A `mapFeatures` entry. Corrections are shown whatever overlay it is on. */
  featureId: string;
  verdict: PlotVerdict;
  /** Required for MISPLACED; may lie outside the theater (skins point to it). */
  actualPosition?: GeoPoint;
  /** One or two sentences, shown beside the corrected plot. */
  note: string;
}

/** The theater map redrawn with hindsight. Revealed only after the order is given. */
export interface GroundTruthMap {
  /** How to frame the map for the reveal. */
  mapState: MapState;
  corrections: PlotCorrection[];
  /**
   * What the room never plotted at all, drawn as CONFIRMED. Feature ids must
   * not clash with `mapFeatures`. Points may lie outside the theater.
   */
  unplotted: (MapFeature & { note: string })[];
}

/** `sourceIds` here cover the prompt and `historicalOutcome`. */
export interface DecisionGate extends Cited {
  prompt: string;
  /** Exactly three. */
  choices: DecisionChoice[];
  historicalOutcome: string;
  groundTruth: GroundTruthItem[];
  /** Optional: briefings without one simply have no map reveal. */
  groundTruthMap?: GroundTruthMap;
}

// ---------------------------------------------------------------------------
// Replay: what happened once the historical order was given, played on the map
// ---------------------------------------------------------------------------

/**
 * What a force is, so a skin can draw it moving and fighting:
 *   INFANTRY  men on foot, in line or column     CAVALRY   mounted men
 *   ARTILLERY guns                               ARMOUR    tanks and other fighting vehicles
 *   WARSHIP   fighting ships                     TRANSPORT ships or vehicles carrying men and stores
 *   AIRCRAFT  aeroplanes                         PEOPLE    those who do not fight: the sick, a court, a crowd
 *   ANIMALS   a herd
 *   LANDING_CRAFT  small craft that run in to a beach abreast, in a wave, and ground there
 *   GLIDERS        gliders: they come down once, scattered over their landing zone, and stay where they stopped
 * An expedition is followed the same way, its bodies being its means of travel:
 *   SLEDGE_PARTY   men in harness hauling their sledge (`strength` the men; `members` their names)
 *   PONIES         ponies led in a string, each with its sledge (`counted: "ponies"`)
 *   DOG_TEAM       dog teams with their drivers and sledges (`counted: "dogs"` or "teams")
 *   MOTOR_SLEDGE   motor sledges (`counted: "motors"`)
 * These leave their track behind them on the snow for the rest of the replay.
 */
export const FORCE_KINDS = ['INFANTRY', 'CAVALRY', 'ARTILLERY', 'ARMOUR', 'WARSHIP', 'TRANSPORT', 'AIRCRAFT', 'PEOPLE', 'ANIMALS', 'LANDING_CRAFT', 'GLIDERS', 'SLEDGE_PARTY', 'PONIES', 'DOG_TEAM', 'MOTOR_SLEDGE'] as const;
export type ForceKind = (typeof FORCE_KINDS)[number];

/**
 * One body the replay follows: a corps, a regiment, a ship, a column of
 * transports. Like a MOVE gesture, the places it is put are sourced; the
 * track between them and the shape of its formation are not, and skins say so.
 */
export interface ReplayForce extends Cited {
  forceId: string;
  /** Short enough to letter beside it: "Pickett's division", "Kirishima". */
  label: string;
  allegiance: Allegiance;
  kind: ForceKind;
  /** How many at the start, when a source gives it. Skins count it down as `LOSS` events land. */
  strength?: number;
  /** What `strength` counts, in the plural: "men" (the default), "ships", "guns", "aircraft". */
  counted?: string;
  /** Where it stands when the replay opens. Absent: not yet on the field, until an ENTER event. */
  position?: GeoPoint;
  /** The two ends of its line, when it is drawn up in line. Absent: a column or a mass. */
  front?: [GeoPoint, GeoPoint];
  /** The briefing's plot that this force was, when the room had it plotted. */
  featureId?: string;
  /** The work (`ReplayWork.workId`) it holds as the replay opens: its men line the trench, or lie in the shell holes. Needs a position. */
  into?: string;
  /** As the replay opens it is not drawn up but spread over ground this far round its position (a garrison in its billets, pickets along a shore). */
  scatterKm?: number;
  /**
   * The people of a small party, by name, when the story follows each of them (five men and a
   * sledge). Skins keep a roster: what a FALL event says has become of each. A FALL with this force
   * must name one of them.
   */
  members?: string[];
}

/**
 * A field work the replay is fought over. Unlike the briefing's WORKS plots this is hindsight:
 * the work as it was. `path` or `position` (with `radiusKm` for CRATERS and RUINS) as its kind needs.
 */
export interface ReplayWork extends Cited, Fieldwork {
  workId: string;
  /** Lettered beside it when the chart is close enough: "Tranchée de Calonne". */
  label?: string;
  allegiance: Allegiance;
  path?: GeoPoint[];
  /** A HEDGEROW work only, in place of `path`: the net of hedges round a group of fields. */
  paths?: GeoPoint[][];
  position?: GeoPoint;
  radiusKm?: number;
  /** True: not there as the replay opens; a DIG event makes it. */
  unbuilt?: boolean;
  /** The briefing's WORKS plot that this was, when the room had it plotted. */
  featureId?: string;
}

/**
 * What can happen in a shot:
 *   ENTER      a force comes onto the field at `to` (marching in from `from` when given, by way of `via`).
 *              `outOf` in place of `from`: it comes out of another force, from wherever that one is at that
 *              instant (men down the ramp of a landing craft, out of a glider, a company told off from its
 *              battalion). `by: PARACHUTE`: it comes down under canopies. `scatterKm`: it arrives spread
 *              over ground that far round `to`, and stays so until a MOVE gathers it
 *   MOVE       it goes to `to`, by way of `via`; `front` is its line on arrival; `pace`; `scatterKm` when
 *              it is still spread out on arrival (absent: it has gathered)
 *   FIRE       it fires on `target` (a force) or `at` (a place) with `weapon`
 *   CLASH      `forces` fight hand to hand, or ships at point-blank, where they stand
 *   HOLD       it stands its ground under attack
 *   LOSS       it loses men: down to `remaining` when a source counts them, else `severity`
 *   ROUT       it breaks and runs (towards `to`, when a source says where)
 *   RALLY      a routed force re-forms where it is
 *   DESTROY    it ceases to exist as a force: `how`
 *   LEAVE      it quits the field intact, towards `to`
 *   FALL       a named person is hit: `name`, `fate`, at `at` or with `force`
 *   BURN       something is set alight at `at` (or the `force` itself, a ship): burns on through the scene
 *   ILLUMINATE a searchlight or star shell from `force` on `target` or `at`
 *   NOTE       a few words lettered on the chart at `at`: `text`; stays through the scene
 *   BOMBARD    shellfire falls on ground, not on a force: round `at` out to `radiusKm`, or along the
 *              line `front` to a depth of `radiusKm`; with `to` it creeps there as the event runs.
 *              `weight`, `weapon` (ARTILLERY when absent), and `force` when the guns are on the field
 *              (else `from`, a place the fire comes from). The ground it tears stays torn for the
 *              rest of the replay; GAS_SHELLS leave a cloud that hangs through the scene
 *   WRECK      a work is knocked about: `work` goes to `state` (BATTERED or LEVELLED)
 *   DIG        a work is dug or repaired: `work` goes to `state` (UNFINISHED or INTACT; INTACT when absent);
 *              `force` when a force on the field does the digging
 *   SMOKE      smoke lies round `at` out to `radiusKm`, or along the line `front`, until the scene ends:
 *              a screen laid by `force`, or the smoke of burning grass and buildings
 *   CAMP       it halts and pitches camp where it stands (or at `at`): until its next MOVE it is a tent with
 *              the party inside, and the site stays marked as a camp for the rest of the replay
 *   FIND       something dug up long afterwards is shown where it was excavated, at `at` (with `radiusKm`
 *              when it is a layer or a scatter, not one object): `text`, a few words. It stays to the end
 *              of the replay. For a battle known from its finds: the find is the record, and whatever is
 *              then played over it is a reading
 *   DETONATE   a single bomb of a new kind bursts over `at`, `heightM` above the ground when a source gives it:
 *              a flash, and then `rings`, each a distance a source gives for an effect, in the source's own
 *              words ("almost everything destroyed"). The rings stay to the end of the replay. What stood
 *              inside them is told by the shots and shown by DEVASTATION works, never drawn as people
 */
export const REPLAY_EVENT_KINDS = ['ENTER', 'MOVE', 'FIRE', 'CLASH', 'HOLD', 'LOSS', 'ROUT', 'RALLY', 'DESTROY', 'LEAVE', 'FALL', 'BURN', 'ILLUMINATE', 'NOTE', 'BOMBARD', 'WRECK', 'DIG', 'SMOKE', 'FIND', 'CAMP', 'DEPORT', 'OPEN', 'CLOSE', 'KILL', 'COUNT', 'RING', 'DETONATE', 'FORM'] as const;
export type ReplayEventKind = (typeof REPLAY_EVENT_KINDS)[number];

/**
 * SWIM: afloat under its own power (an amphibious tank, a swimming man); a LOSS while swimming is a
 * foundering. WADE: through the shallows, slowly. CLIMB: up a cliff or a wall, in files.
 * HAUL: men in harness dragging a sledge, leaning into the traces. SKI: on ski. SAIL: a sledge with
 * its sail set before a following wind, the men steadying it.
 */
export const REPLAY_PACES = ['MARCH', 'CHARGE', 'WITHDRAW', 'SWIM', 'WADE', 'CLIMB', 'HAUL', 'SKI', 'SAIL'] as const;
export type ReplayPace = (typeof REPLAY_PACES)[number];

/**
 * HEAVY_ARTILLERY: siege and super-heavy pieces (slow, and each burst far larger). MORTARS: trench
 * mortars, lobbed high over a short range. GRENADES: thrown, at arm's length. FLAMETHROWERS: a jet
 * of fire over a few tens of metres. GAS_SHELLS: shells that leave a cloud where they fall.
 * ROCKETS: fired in salvoes of many at once, with long trails.
 */
export const REPLAY_WEAPONS = ['MUSKETRY', 'RIFLES', 'MACHINE_GUNS', 'ARTILLERY', 'HEAVY_ARTILLERY', 'MORTARS', 'GRENADES', 'FLAMETHROWERS', 'GAS_SHELLS', 'NAVAL_GUNS', 'TORPEDOES', 'BOMBS', 'ARROWS', 'SPEARS', 'ROCKETS'] as const;
export type ReplayWeapon = (typeof REPLAY_WEAPONS)[number];

/** How hard a bombardment falls. DRUMFIRE: so many shells that no single burst can be told from the next. */
export const BOMBARD_WEIGHTS = ['HARASSING', 'HEAVY', 'DRUMFIRE'] as const;
export type BombardWeight = (typeof BOMBARD_WEIGHTS)[number];

/**
 * What lies on the ground or falls from the sky through a scene. Each needs a claim, cited by a shot of the scene.
 * BLIZZARD: wind-driven snow so thick that nothing can be seen or done in it. DRIFT: snow blowing low
 * along the surface under a clearer sky.
 */
export const REPLAY_CONDITIONS = ['SNOW_LYING', 'SNOWFALL', 'RAIN', 'FOG', 'MUD', 'ROUGH_SEA', 'OVERCAST', 'BLIZZARD', 'DRIFT', 'BLACK_RAIN'] as const;
export type ReplayCondition = (typeof REPLAY_CONDITIONS)[number];

/**
 * How a force ended. DISPERSED: it melted away without being beaten in the field. ABANDONED: left where
 * it stood (a broken-down motor, a sledge). PERISHED: it died of cold, hunger or exhaustion, or was put
 * down, with no enemy's hand in it.
 */
export const REPLAY_ENDS = ['DESTROYED', 'SURRENDERED', 'CAPTURED', 'SUNK', 'DISPERSED', 'ABANDONED', 'PERISHED'] as const;
export type ReplayEnd = (typeof REPLAY_ENDS)[number];

/**
 * What befell a named person. The first four are a battle's. An expedition's: DIED (of cold, hunger,
 * exhaustion or illness), and four that leave the person with the party but the worse for it, which a
 * skin shows on the party's roster and not as a mark on the ground: INJURED, FROSTBITTEN, SICK,
 * SNOW_BLIND. One person may suffer several in turn.
 */
export const REPLAY_FATES = ['KILLED', 'MORTALLY_WOUNDED', 'WOUNDED', 'CAPTURED', 'DIED', 'INJURED', 'FROSTBITTEN', 'SICK', 'SNOW_BLIND'] as const;
export type ReplayFate = (typeof REPLAY_FATES)[number];

export const REPLAY_SEVERITIES = ['LIGHT', 'HEAVY', 'RUINOUS'] as const;
export type ReplaySeverity = (typeof REPLAY_SEVERITIES)[number];

/**
 * The going underfoot, as a traveller would call it. FIRM: a good hard surface. SOFT: deep or soft
 * snow that the feet and runners sink in. SASTRUGI: wind-cut ridges. CRYSTALS: cold loose crystals
 * that grip the runners "like sand". ICE: bare blue ice. CREVASSED: broken by crevasses or pressure.
 */
export const SURFACES = ['FIRM', 'SOFT', 'SASTRUGI', 'CRYSTALS', 'ICE', 'CREVASSED'] as const;
export type Surface = (typeof SURFACES)[number];

/**
 * What the elements were for the stretch of time a shot tells, each from a source and in the
 * source's own unit: the temperature (`value` as recorded, `low` a second and lower reading such as
 * a night minimum), the wind (where it blew from as a compass bearing, and its force on the
 * Beaufort scale, each only when recorded) and the surface. Skins show them as instruments beside
 * the chart and in how the scene is drawn. At least one of the three.
 */
export interface Elements {
  temperature?: { value: number; low?: number; unit: 'F' | 'C' };
  wind?: { fromDeg?: number; force?: number };
  surface?: Surface;
}

/**
 * A store running down, for a bar beside the chart: `value` of `max`, in `unit` ("days' food",
 * "gallons of oil", "miles to the depot"). `low`: at or below this it is drawn as short. A later
 * entry with the same `label` replaces the earlier, and one with `clear` takes it down; a new scene
 * starts with none. Every number needs a claim.
 */
export interface Gauge {
  label: string;
  value: number;
  max: number;
  unit: string;
  low?: number;
  /** True: this label's bar is taken down (the count no longer applies). `value` and `max` are then ignored. */
  clear?: boolean;
}

/**
 * A place people were held in or sent to, in a replay that tells a deportation (owner's decision,
 * November 2026, for the Wannsee briefing). GHETTO, TRANSIT_CAMP and COMMUNITY (the Jews of a town
 * or a country, where no ghetto was made) are where transports left from; KILLING_CENTRE and CAMP
 * are where they went. Nobody is drawn: a holding place is a ring whose area is the number a source
 * counts there, a transport is a mark moving along the line, and a killing centre keeps a count of
 * those a source says were sent to it. Every name, place, date and number needs a claim; the line a
 * transport is drawn along is approximate unless its `via` is sourced, and skins say so.
 *
 * SHOOTING_SITE is a ravine, forest or fort where people were shot (a KILL event says how many).
 * POPULATION is the Jews of a whole country or territory: `held` is the number a source counts
 * before, `tabled` what a document of the perpetrators listed for it; it comes down as DEPORT and
 * KILL events name it in `of` (the project's subtraction, which skins must say) or as a COUNT
 * gives the number a source counts murdered of it (`count`) or left of it (`remaining`).
 */
export const SITE_KINDS = ['GHETTO', 'TRANSIT_CAMP', 'COMMUNITY', 'KILLING_CENTRE', 'CAMP', 'SHOOTING_SITE', 'POPULATION'] as const;
export type SiteKind = (typeof SITE_KINDS)[number];

export interface ReplaySite extends Cited {
  siteId: string;
  kind: SiteKind;
  name: string;
  position: GeoPoint;
  /** How many people a source counts there as the replay opens (or when the site is opened). */
  held?: number;
  /** Not yet there as the replay opens: an OPEN event brings it onto the chart. */
  unopened?: boolean;
  /** POPULATION: the figure a document of the time listed for this country (the Wannsee protocol's table), shown beside the sourced count. */
  tabled?: number;
}

/**
 * What a replay's running count is measured against: a figure of the perpetrators' own (the
 * protocol's "over 11 million"). The count itself is worked out from the replay's events
 * (`ReplayMoment.reckoning`), never written here.
 */
/**
 * How people were murdered, as a source breaks its total down: a COUNT with no site may give the
 * source's figure for one of these, which then stands in the running count in place of the sum of
 * the places the telling happens to name.
 */
export const KILLING_MEANS = ['KILLING_CENTRES', 'SHOOTINGS', 'GHETTOS_AND_CAMPS', 'OTHER'] as const;
export type KillingMeans = (typeof KILLING_MEANS)[number];

/**
 * What became of a person a replay follows after the action (owner's decision, November 2026, for
 * the fifteen men of the Wannsee Conference). IMPRISONED: held by a court's sentence or interned;
 * RELEASED: let out again; DEAD: executed, killed or by his own hand; DIED: any other death, an accident included; FLED:
 * got away abroad; MISSING. Each needs a claim. A shot lists them in the order they happened and a
 * skin plays them over the person's portrait in that order (bars come down and lift, a cross is
 * stamped): the marks are symbols, and say no more than the shot's text does.
 */
export const PERSON_FATES = ['IMPRISONED', 'RELEASED', 'DEAD', 'DIED', 'FLED', 'MISSING'] as const;
export type PersonFate = (typeof PERSON_FATES)[number];

/** Somebody a replay shows by portrait while it tells what became of them. */
export interface ReplayPerson extends Cited {
  personId: string;
  /** As lettered under the portrait, e.g. "Heydrich". */
  name: string;
  /** Their office at the time of the briefing, in a few words. */
  post?: string;
  portrait?: Portrait;
}

export interface ReplayReckoning extends Cited {
  /** The figure. */
  of: number;
  /** Whose it is and what it counted, in a few words. */
  label: string;
}

/**
 * How infantry stands when it is not simply in line. SQUARE: hollow squares against cavalry, set
 * chequerwise in two lines. LINE: back into line. A FORM event sets it for `force` or for each of
 * `forces`; it lasts until the force next moves, breaks or is formed otherwise. That squares were
 * formed, and how many when `count` is given, needs a claim; where each square stands is the
 * skin's reconstruction. Cavalry in a CLASH with a force in squares rides round and between them.
 */
export const REPLAY_FORMATIONS = ['SQUARE', 'LINE'] as const;
export type ReplayFormation = (typeof REPLAY_FORMATIONS)[number];

/** One thing that happens during a shot. Which fields it takes depends on `kind` (see `REPLAY_EVENT_KINDS`). */
export interface ReplayEvent {
  kind: ReplayEventKind;
  /** The force that acts or suffers. Every kind but CLASH and NOTE (optional for FALL and BURN). */
  force?: string;
  /** CLASH: two or more forces. FORM: the forces that form, in place of `force`. */
  forces?: string[];
  /** FORM. */
  formation?: ReplayFormation;
  /** FORM into SQUARE with a `count`: how many of those squares a source gives to one of the forces, by force id. The rest are shared among the others. */
  shares?: Record<string, number>;
  /** FIRE, ILLUMINATE: the force fired on or lit up. */
  target?: string;
  /** ENTER, MOVE: where it ends up. ROUT, LEAVE: where it makes for. BOMBARD: where the fire creeps to. */
  to?: GeoPoint;
  /** ENTER: where it comes from. BOMBARD without a `force`: a place the fire comes from (only its direction is used). */
  from?: GeoPoint;
  /** ENTER, in place of `from`: the force it comes out of (a landing craft, a glider, an aircraft, its parent body). */
  outOf?: string;
  /** ENTER: how it arrives, when not on its feet or its keel. */
  by?: 'PARACHUTE';
  /** ENTER, MOVE: how far round `to` it lies spread on arrival, when a source says it came down or came ashore scattered. */
  scatterKm?: number;
  /** MOVE, and ENTER with a `from`: places it passes on the way. */
  via?: GeoPoint[];
  /** ENTER, MOVE: the ends of its line once there. BOMBARD: the two ends of the line the fire falls along. */
  front?: [GeoPoint, GeoPoint];
  /**
   * ENTER, MOVE: the work (`ReplayWork.workId`) it goes into on arrival, where its men line the
   * trench or lie in the shell holes. A later MOVE without `into` takes it out again: at the
   * CHARGE, over the top in waves.
   */
  into?: string;
  /** WRECK, DIG: the work. */
  work?: string;
  /** WRECK, DIG: what the work becomes. */
  state?: WorkState;
  /** BOMBARD. */
  weight?: BombardWeight;
  /** BOMBARD, SMOKE: how far the fire falls (or the smoke lies) from `at`, or to either side of the line `front`. Absent = 0.4. FIND: how far the layer or scatter reaches (absent: one spot). */
  radiusKm?: number;
  /** MOVE. Absent = MARCH. */
  pace?: ReplayPace;
  /** FIRE, and BOMBARD (ARTILLERY, HEAVY_ARTILLERY, MORTARS, GAS_SHELLS, NAVAL_GUNS, BOMBS or ROCKETS; absent = ARTILLERY). */
  weapon?: ReplayWeapon;
  /** CAMP: where, when not where the force stands. */
  /** LOSS: how many are left, when a source counts them. DEPORT: how many a source counts left at the site afterwards. COUNT: how many a source counts left in a holding place or a POPULATION. */
  remaining?: number;
  /** LOSS, when no source counts them. */
  severity?: ReplaySeverity;
  /** DEPORT: the site (`ReplaySite.siteId`) the transports leave. OPEN, CLOSE: the site. KILL: where people were murdered. COUNT: the site a source's reckoning is of (absent: of everything). */
  site?: string;
  /** RING: a place the shot names, circled for as long as the shot lasts (`at`, and `text` to letter it). A place off the chart is shown on a small sheet of the world. */
  /** COUNT with no site: the way of murder the figure is a source's total for; absent, it is the total for everyone. */
  means?: KillingMeans;
  /** DEPORT, KILL: the POPULATION site these people are counted out of, when a source says which country they were from. */
  of?: string;
  /** DEPORT: the site they are sent to. */
  toSite?: string;
  /** FORM into SQUARE: how many squares stood among the forces named, when a source counts them (how they are shared out between those forces is the skin's). */
  /** DEPORT: how many people, when a source counts them. It is added to what the destination has received, which skins print as a floor ("at least"); it is never subtracted from the site left, whose ring changes only with `remaining`. KILL: how many people a source counts murdered there, added to the site's toll. COUNT: a source's own total, which replaces the running sum (for a site: everyone murdered there to that date; with no site: everyone, as the source reckons it, with `text` naming whose figure it is). */
  count?: number;
  /** DESTROY. */
  how?: ReplayEnd;
  /** FALL: who, e.g. "Brigadier General Armistead". */
  name?: string;
  /** FALL. */
  fate?: ReplayFate;
  /** FIRE (in place of `target`), FALL, BURN, ILLUMINATE, NOTE, FIND, BOMBARD and SMOKE (in place of `front`): the place. */
  at?: GeoPoint;
  /** NOTE, FIND: the words, a handful. */
  text?: string;
  /** DETONATE: the height of the burst above the ground in metres, when a source gives it. */
  heightM?: number;
  /** DETONATE: distances from the point under the burst that a source gives for an effect, each lettered in the source's terms. */
  rings?: { radiusKm: number; label: string }[];
  /**
   * When in the shot it happens, as fractions of the shot from 0 to 1. Absent,
   * a movement or a fight fills the shot and a blow (LOSS, ROUT, DESTROY, FALL)
   * lands in its second half.
   */
  start?: number;
  end?: number;
}

/**
 * A moment on a clock, where the telling runs to the minute across places that keep different time.
 * `local` is the time as the place kept it ("1945-08-06T08:15" or with seconds), `offsetMin` that
 * clock's minutes ahead of GMT (540 for Japan, -240 for Washington on Eastern War Time) and `zone`
 * its name as a reader would say it ("Japanese time"). Every time needs a claim.
 */
export interface ReplayClock {
  local: string;
  offsetMin: number;
  zone: string;
}

/** How an advisor's words in the briefing held up. */
export const ADVICE_VERDICTS = ['WRONG', 'BORNE_OUT', 'UNHEEDED'] as const;
export type AdviceVerdict = (typeof ADVICE_VERDICTS)[number];

/**
 * One step of the story: a sentence or two the narrator speaks, and what
 * happens on the map meanwhile. `text` is told plainly, as a story is; who
 * says so, and how far they are to be trusted, goes in `caveat`, which skins
 * keep with the references. `sourceIds` cover both.
 */
/** Visual arrangement of representative marks. Spacing is in multiples of the normal interval. */
export interface FormationKey {
  time: number;
  files: number;
  interval: number;
  distance: number;
  /** Extra space after every N ranks. Zero disables the break. */
  group: number;
  gap: number;
  disorder: number;
  stagger: boolean;
  /** Fixed compass bearing. Omit to follow the plotted route. */
  facing?: number;
}

export interface FormationTrack {
  force: string;
  marks: number;
  keys: FormationKey[];
}

export interface ReplayShot extends Cited {
  formations?: FormationTrack[];
  /** Map direction only. Keep these forces off the chart until this fraction of this shot. */
  reveals?: { forces: string[]; atFraction: number }[];
  /** One to three sentences, spoken aloud. Obeys the same speech rules as a transcript. */
  text: string;
  /** The people this shot speaks of (`ReplayPerson.personId`), what the shot says became of each, in order, and a few sourced words for under the portrait ("executed, July 1948"). */
  people?: { person: string; fates?: PersonFate[]; word?: string }[];
  /** Attribution, doubt and disagreement: "Chard's own count; Laband thinks about 600." */
  caveat?: string;
  /**
   * Speculative and legendary tiers only: which sentences of `text` (0-based, as `lib/sentences.ts`
   * cuts them) are a reading or an inference rather than record, and whose. Skins underline them as
   * they do in a transcript; whose reading it is goes in `caveat`. A shot that is inference as a
   * whole carries `inference` instead.
   */
  inferred?: { sentence: number; by: InferenceSource }[];
  /** Hold the map here. Absent: the scene's `frame`, or else whatever the shot's events involve. */
  frame?: ReplayFrame;
  events: ReplayEvent[];
  /**
   * Advice from the briefing that this shot bears on. `said` is the advisor's
   * own words, verbatim from the transcript of `nodeId`.
   */
  advice?: { advisorRole: AdvisorRole; nodeId: string; said: string; verdict: AdviceVerdict };
  /** Figures for the running count beside the map. A later entry with the same `label` replaces the earlier. */
  tally?: { label: string; value: string; allegiance: Allegiance }[];
  /** The moment this shot tells, on the clock of the place it happens in. Skins show it, and how long that is before or after `Replay.zero`. */
  clock?: ReplayClock;
  /** An exhibit of the briefing (`Exhibit.exhibitId`) laid beside the telling while this shot plays: a photograph, a message, a document. */
  exhibit?: string;
  /**
   * Somebody's own recorded words, shown beside the telling and not spoken by the narrator's voice as
   * the project's: verbatim from a source (in a named translation where it was not given in English).
   * `by` is who (with age and calling where the source gives them), `where` is where they were, `given`
   * is when the account was given.
   */
  words?: { text: string; by: string; where?: string; given?: string };
  /** The day or days this shot tells, when the scene's `when` covers many: "11 February". */
  when?: string;
  /** `when` or `clock` as dates a skin can lay on a calendar (see `ReplaySpan`). */
  span?: ReplaySpan;
  /** This shot's weather and ground, in place of the scene's `conditions` (an empty list: none). */
  conditions?: ReplayCondition[];
  /** Temperature, wind and surface as recorded for this stretch. They stand until a later shot of the scene gives others. */
  elements?: Elements;
  /** Stores in hand, for the bars beside the chart. */
  gauges?: Gauge[];
  /**
   * Where the tide stands as the shot ends, on the replay's `shores`: 0 at the low-water line, 1 at
   * the high-water line. Through the shot the water comes from where it stood before. Needs a claim
   * (the heights and times it is worked out from).
   */
  tide?: number;
}

/** The ground to show: `spanKm` across the shorter side of the map, centred here. */
export interface ReplayFrame {
  center: GeoPoint;
  spanKm: number;
}

/**
 * When an act or a shot happened, for laying it on a calendar: the earliest and the latest moment its
 * `when` (or `clock`) allows, each "YYYY-MM-DDTHH:MM" on the place's own calendar (a year before 1 is
 * astronomical: 216 BC is "-0215"). `approximate` when either end is looser than a day or an hour the
 * heading states: a part of a month, a part of the day, "about", "and after". `npm run stage` reads it
 * from `when` where an author has not set it; a heading that names no date gets none.
 */
export interface ReplaySpan {
  from: string;
  to: string;
  approximate?: boolean;
}

export const REPLAY_LIGHTS = ['DAY', 'DUSK', 'NIGHT'] as const;
export type ReplayLight = (typeof REPLAY_LIGHTS)[number];

/** An act of the story: one place and time. */
export interface ReplayScene {
  /** e.g. "The cannonade". */
  title: string;
  /** When, for the clock: "3 July, about one o'clock". */
  when: string;
  /** The same as dates a skin can lay on a calendar (see `ReplaySpan`). */
  span?: ReplaySpan;
  /** Absent = DAY. */
  light?: ReplayLight;
  /** Snow lying or falling, rain, fog, mud, a rough sea, overcast: whatever a source says of this place and time. */
  conditions?: ReplayCondition[];
  /** Where this act happens, for a heading when the telling cuts between places: "Tokyo", "Over Kokura". */
  place?: string;
  /** The chart this act is played on, when it is not the replay's own: the telling cuts to it. */
  theaterId?: TheaterId;
  /** True: the place lies on no chart of this briefing (a ship in another ocean, a distant capital). Skins show its heading and its papers, and no map. Such a scene's shots have no events. */
  offChart?: boolean;
  /** Where the tide stands as the scene opens (see `ReplayShot.tide`). Absent: where the last scene left it. */
  tide?: number;
  frame?: ReplayFrame;
  shots: ReplayShot[];
}

/**
 * What happened after the historical order, told as a story and played on the
 * map: forces move, meet, fight and break. It is hindsight, shown only after
 * the user's order is given, whichever order that was.
 */
export interface Replay {
  /** e.g. "The third of July". */
  title: string;
  /**
   * Read first to a user who chose another order: exactly three sentences. The
   * first two say which order was in fact given; the third says why.
   */
  otherwise: Cited & { text: string };
  forces: ReplayForce[];
  /**
   * Works the action turns on that no chart shows (a wall, a building, a
   * ditch), drawn by the skin as a labelled reconstruction. `note` says what
   * it is drawn from.
   */
  ground?: Cited & { marks: DiagramMark[]; note: string };
  /**
   * The field works the action is fought over: trenches, wire, dugouts, forts, torn ground. Each
   * is SURVEYED from a named period map or RECONSTRUCTED along sourced places, and the skin says which.
   */
  works?: ReplayWork[];
  /** The places people were held in and sent to, in a replay that tells a deportation. */
  sites?: ReplaySite[];
  /** The people whose portraits a shot may bring up (`ReplayShot.people`). */
  people?: ReplayPerson[];
  /** The perpetrators' own figure the running count of the murdered is drawn against. */
  reckoning?: ReplayReckoning;
  /** The tidal shores the action crosses: the skin draws the water between their lines where `tide` puts it. */
  shores?: Shore[];
  /**
   * The chart the replay is played on, when it is not the briefing's own: a decision taken over a
   * map of a whole sea may be fought out on a map of one coast.
   */
  theaterId?: TheaterId;
  /** The instant the telling counts from, when its shots carry a `clock`: `label` says what it is ("the bomb's release"). */
  zero?: ReplayClock & { label: string };
  /** At least one. */
  scenes: ReplayScene[];
  /** How it came out, in a line, for the end card: "The assault was repulsed." */
  result: Cited & { text: string };
}

export interface FactionBriefing {
  briefingId: string;
  battleId: string;
  factionName: string;
  commanderTitle: string;
  /** Who the user plays. Written by `npm run stage` from research/<id>/portraits.json. */
  commander?: CommanderProfile;
  /** Written by `npm run stage` from research/<id>/portraits.json. */
  flag?: FactionFlag;
  /** Where and when the user is standing, for the header strip. */
  /**
   * `light`: whether it was day, half-light or night where the commander sat, when `localTime` settles it
   * (a skin may dim its chart). The project's reading of that sourced time, kept in research/setting-light.json
   * with its reason and applied by `npm run stage`; absent where the time does not say.
   */
  setting: { location: string; localTime: string; dateLabel: string; light?: ReplayLight };
  /**
   * What a chart's legend calls the party plotted as ENEMY, when "enemy" is the wrong word for it: a rival
   * expedition ("The Norwegian party"). Absent: the enemy.
   */
  otherSide?: string;
  /** Key into the skin registry (src/components/skins/index.ts). */
  eraSkinId: string;
  theaterId: TheaterId;
  /** BCP-47 tags the CastingDirector may draw voices from, e.g. ["en-GB", "en-US"]. */
  accentPool: string[];
  advisors: AdvisorProfile[];
  rootNodeId: string;
  nodes: Record<string, BriefingNode>;
  mapFeatures: MapFeature[];
  /**
   * Tidal shores on the briefing's chart, each with the tide as the room had it for the decision
   * moment (`tide`: 0 at the low-water line, 1 at the high-water line), which needs a claim like
   * any plot. `overlays` as for a map feature (empty = always shown).
   */
  shores?: (Shore & { tide: number; overlays: OverlayType[] })[];
  /** What advisors can lay on the table. Every exhibit is used by at least one beat. */
  exhibits?: Exhibit[];
  /** Weather that beats can lay over the chart. Every picture is used by at least one beat. */
  weather?: WeatherPicture[];
  decisionGate: DecisionGate;
  /** The historical order played out on the map. Written by `npm run stage` from research/<id>/replay.json. */
  replay?: Replay;
  /**
   * Present in a TIER_5_LEGENDARY briefing and only there: one sentence for the
   * reader saying whose telling this is and that it is tradition, not a record
   * of events. Every unmarked statement in such a briefing is what the ancient
   * text it cites tells. Skins show it before the briefing, with each report and
   * in the debrief, and word the debrief as a story's outcome, not a fact's.
   */
  legend?: string;
  /**
   * A few sentences a reader must have before the briefing begins, when the subject needs it: what
   * this scenario is, what the chair they are about to sit in was, and what the record is. Skins
   * show it before the briefing and above the debrief. Not a place for facts that need a source
   * beyond those the briefing already cites.
   */
  notice?: string;
  /** Sourcing caveat shown in the UI, e.g. that dialogue is reconstructed. */
  editorialNote: string;
  /** Every source cited anywhere in this briefing, and nothing uncited. */
  sources: Source[];
}

// ---------------------------------------------------------------------------
// Voice casting
// ---------------------------------------------------------------------------

export interface VoiceProfile {
  voiceId: string;
  displayName: string;
  /** BCP-47 tag, e.g. "en-GB", "en-GB-scotland". */
  accent: string;
  gender: SpeakerGender;
  ageBand: AgeBand;
  register: 'LOW' | 'MID' | 'HIGH';
  /** Web Speech fallback parameters (0.5–2 pitch, 0.5–2 rate). */
  pitch: number;
  rate: number;
  /** Substrings matched against SpeechSynthesisVoice.name, in preference order. */
  webSpeechHints: string[];
  /**
   * One sentence describing the voice for a hosted TTS model that takes
   * instructions (OpenAI gpt-4o-mini-tts) or designs voices (ElevenLabs), so
   * offline clips carry the accent and age that a stock voice id cannot.
   */
  direction: string;
  /** Ids for hosted TTS providers, used when pre-rendering clips offline. */
  providerVoiceIds: { elevenlabs?: string; openai?: string };
}

export type Casting = Partial<Record<AdvisorRole, VoiceProfile>>;

export interface CastingDirector {
  /**
   * Deterministic: the same briefingId, accent pool and advisors always
   * return the same casting, and no two roles share a voice. Each advisor
   * gets a voice of their gender (required), then the closest accent and age.
   */
  cast(briefing: Pick<FactionBriefing, 'briefingId' | 'accentPool' | 'advisors'>): Casting;
}
