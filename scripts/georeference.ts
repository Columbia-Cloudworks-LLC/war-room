/**
 * Georeferencer: fits an affine transform from image pixels to lon/lat by
 * least squares, from control points identified by eye on an archival map.
 * Prints the fit in the `Georeference` shape (src/types/briefing.ts) plus
 * each point's residual in metres, so the misfit is reported, not assumed.
 *
 *   npm run georeference -- research/<id>/georeference/<map>.json
 *   npm run georeference -- <file.json> --json            only the Georeference object
 *   npm run georeference -- <file.json> --locate=-77.2311,39.8309   where a lon,lat falls in the image
 *
 * Control-point file:
 *   {
 *     "image": "exhibits/gettysburg_1863/adams-county-1858.jpg",   path under public/
 *     "width": 3000, "height": 2700,                               the delivered file's pixel size
 *     "points": [
 *       { "name": "Town square", "x": 1520, "y": 1190, "lon": -77.2311, "lat": 39.8309,
 *         "source": "OSM node 123", "holdout": false, "note": "optional" }
 *     ]
 *   }
 * Pixels are measured from the top-left corner of the delivered image: x to
 * the right, y down. Points with "holdout": true are left out of the fit and
 * reported separately, as an independent check. Points with "dropped": "why"
 * are listed but used for nothing.
 *
 * A sheet of the polar regions: add `"polar": { "up": 170 }` to the control file. No affine fit in
 * longitude and latitude holds near a Pole, so the fit is made on a polar stereographic plane about
 * the South Pole instead (kilometres from the Pole, the meridian `up` straight up the sheet), the
 * misfit is measured there, and the Georeference carries it as `polar`. `--locate` is not offered.
 *
 * An affine fit absorbs shift, scale, rotation and shear. It cannot absorb
 * paper shrinkage that varies across a sheet, a seam between mounted sheets,
 * or the surveyor's own errors: those show up in the residuals.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Georeference } from '../src/types/briefing';

interface ControlPoint {
  name: string;
  x: number;
  y: number;
  lon: number;
  lat: number;
  source?: string;
  holdout?: boolean;
  dropped?: string;
  note?: string;
}
interface ControlFile {
  image?: string;
  width?: number;
  height?: number;
  points: ControlPoint[];
  polar?: { up: number };
}
type Triple = [number, number, number];

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const jsonOnly = args.includes('--json');
const locateArg = args.find((a) => a.startsWith('--locate='));
if (!file) {
  console.error('Usage: npm run georeference -- <control-points.json> [--json] [--locate=lon,lat]');
  process.exit(2);
}

const input = JSON.parse(readFileSync(resolve(file), 'utf8')) as ControlFile;
if (!Array.isArray(input.points)) throw new Error('control file: expected a "points" array');
input.points.forEach((p, i) => {
  for (const k of ['x', 'y', 'lon', 'lat'] as const) if (!Number.isFinite(p[k])) throw new Error(`points[${i}] (${p.name}): ${k} must be a number`);
});

const live = input.points.filter((p) => !p.dropped);
const fitPoints = live.filter((p) => !p.holdout);
const holdouts = live.filter((p) => p.holdout);
const dropped = input.points.filter((p) => p.dropped);
if (fitPoints.length < 3) throw new Error('an affine fit needs at least three control points (use eight or more)');

/** Solve the 3x3 system m·v = r by Cramer's rule. */
function solve3(m: [Triple, Triple, Triple], r: Triple): Triple {
  const det = (a: [Triple, Triple, Triple]) =>
    a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
  const d = det(m);
  if (Math.abs(d) < 1e-9) throw new Error('control points are collinear: spread them over the image');
  const col = (k: 0 | 1 | 2) => m.map((row, i) => row.map((v, j) => (j === k ? r[i]! : v)) as Triple) as [Triple, Triple, Triple];
  return [det(col(0)) / d, det(col(1)) / d, det(col(2)) / d];
}

/**
 * Least squares for value = a*x + b*y + c. Pixels and values are centred
 * first so the normal equations stay well conditioned.
 */
function fitPlane(pts: ControlPoint[], value: (p: ControlPoint) => number): Triple {
  const n = pts.length;
  const mx = pts.reduce((s, p) => s + p.x, 0) / n;
  const my = pts.reduce((s, p) => s + p.y, 0) / n;
  const mv = pts.reduce((s, p) => s + value(p), 0) / n;
  let sxx = 0, sxy = 0, syy = 0, sxv = 0, syv = 0;
  for (const p of pts) {
    const x = p.x - mx, y = p.y - my, v = value(p) - mv;
    sxx += x * x; sxy += x * y; syy += y * y; sxv += x * v; syv += y * v;
  }
  const [a, b] = solve3([[sxx, sxy, 0], [sxy, syy, 0], [0, 0, 1]], [sxv, syv, 0]);
  return [a, b, mv - a * mx - b * my];
}

const lon = fitPlane(fitPoints, (p) => p.lon);
const lat = fitPlane(fitPoints, (p) => p.lat);

/** Kilometres from the South Pole on a polar stereographic plane: x to the right, y up, the meridian `up` straight up. */
function onPlane(p: { lon: number; lat: number }, up: number): [number, number] {
  const r = 2 * 6371 * Math.tan((((90 + p.lat) / 2) * Math.PI) / 180);
  const a = ((p.lon - up) * Math.PI) / 180;
  return [r * Math.sin(a), r * Math.cos(a)];
}
const polar = input.polar
  ? { up: input.polar.up, x: fitPlane(fitPoints, (p) => onPlane(p, input.polar!.up)[0]), y: fitPlane(fitPoints, (p) => onPlane(p, input.polar!.up)[1]) }
  : undefined;

const M_PER_DEG = 111_320;
/** Misfit of one point: predicted minus true position, in metres east and north (on a polar sheet: right and up the sheet). */
function misfit(p: ControlPoint) {
  if (polar) {
    const [tx, ty] = onPlane(p, polar.up);
    const east = (polar.x[0] * p.x + polar.x[1] * p.y + polar.x[2] - tx) * 1000;
    const north = (polar.y[0] * p.x + polar.y[1] * p.y + polar.y[2] - ty) * 1000;
    return { east, north, total: Math.hypot(east, north) };
  }
  const east = (lon[0] * p.x + lon[1] * p.y + lon[2] - p.lon) * M_PER_DEG * Math.cos((p.lat * Math.PI) / 180);
  const north = (lat[0] * p.x + lat[1] * p.y + lat[2] - p.lat) * M_PER_DEG;
  return { east, north, total: Math.hypot(east, north) };
}
const rms = (pts: ControlPoint[]) => Math.sqrt(pts.reduce((s, p) => s + misfit(p).total ** 2, 0) / pts.length);

const round = (v: number, sig: number) => Number(v.toPrecision(sig));
const georeference: Georeference = {
  lon: lon.map((v) => round(v, 10)) as Triple,
  lat: lat.map((v) => round(v, 10)) as Triple,
  controlPoints: fitPoints.length,
  rmsMetres: Math.round(rms(fitPoints)),
  ...(polar && { polar: { up: polar.up, x: polar.x.map((v) => round(v, 10)) as Triple, y: polar.y.map((v) => round(v, 10)) as Triple } }),
};

if (jsonOnly) {
  console.log(JSON.stringify(georeference, null, 2));
  process.exit(0);
}

const row = (p: ControlPoint) => {
  const m = misfit(p);
  return `  ${p.name.padEnd(46).slice(0, 46)} ${p.x.toFixed(0).padStart(6)} ${p.y.toFixed(0).padStart(6)}  ${p.lon.toFixed(5).padStart(10)} ${p.lat.toFixed(5).padStart(9)}  ${m.east.toFixed(0).padStart(6)} ${m.north.toFixed(0).padStart(6)} ${m.total.toFixed(0).padStart(6)}`;
};
const head = `  ${'point'.padEnd(46)} ${'x'.padStart(6)} ${'y'.padStart(6)}  ${'lon'.padStart(10)} ${'lat'.padStart(9)}  ${'dE m'.padStart(6)} ${'dN m'.padStart(6)} ${'err m'.padStart(6)}`;

console.log(`${file}${input.image ? ` → ${input.image}` : ''}`);
console.log(`\nControl points used in the fit (${fitPoints.length}):\n${head}`);
fitPoints.forEach((p) => console.log(row(p)));
console.log(`  RMS ${rms(fitPoints).toFixed(1)} m, worst ${Math.max(...fitPoints.map((p) => misfit(p).total)).toFixed(0)} m`);
if (holdouts.length) {
  console.log(`\nHold-out points, not used in the fit (${holdouts.length}):\n${head}`);
  holdouts.forEach((p) => console.log(row(p)));
  console.log(`  RMS ${rms(holdouts).toFixed(1)} m`);
}
if (dropped.length) {
  console.log(`\nDropped (${dropped.length}):`);
  dropped.forEach((p) => console.log(`  ${p.name}: ${p.dropped}`));
}

// Ground size of a pixel and the map's rotation, as a sanity check on the fit.
if (polar) {
  console.log(`\nPolar sheet, ${polar.up}° up: ${(Math.hypot(polar.x[0], polar.y[0]) * 1000).toFixed(1)} m/px across, ${(Math.hypot(polar.x[1], polar.y[1]) * 1000).toFixed(1)} m/px down.`);
  console.log(`\nGeoreference:\n${JSON.stringify(georeference, null, 2)}`);
  process.exit(0);
}
const midLat = fitPoints.reduce((s, p) => s + p.lat, 0) / fitPoints.length;
const kx = M_PER_DEG * Math.cos((midLat * Math.PI) / 180);
const perPxX = Math.hypot(lon[0] * kx, lat[0] * M_PER_DEG);
const perPxY = Math.hypot(lon[1] * kx, lat[1] * M_PER_DEG);
const rotation = (Math.atan2(lat[0] * M_PER_DEG, lon[0] * kx) * 180) / Math.PI;
console.log(`\nScale ${perPxX.toFixed(2)} m/px across, ${perPxY.toFixed(2)} m/px down; image x axis points ${Math.abs(rotation).toFixed(1)}° ${rotation >= 0 ? 'north' : 'south'} of east.`);

if (input.width && input.height) {
  const at = (x: number, y: number) => `${(lat[0] * x + lat[1] * y + lat[2]).toFixed(4)}, ${(lon[0] * x + lon[1] * y + lon[2]).toFixed(4)}`;
  console.log(`Corners (lat, lon): top-left ${at(0, 0)} · top-right ${at(input.width, 0)} · bottom-left ${at(0, input.height)} · bottom-right ${at(input.width, input.height)}`);
}

if (locateArg) {
  const [qLon, qLat] = locateArg.slice('--locate='.length).split(',').map(Number);
  if (qLon === undefined || qLat === undefined || !Number.isFinite(qLon) || !Number.isFinite(qLat)) throw new Error('--locate expects lon,lat');
  // Invert the 2x2 part of the affine.
  const det = lon[0] * lat[1] - lon[1] * lat[0];
  const dLon = qLon - lon[2], dLat = qLat - lat[2];
  console.log(`\n${qLon}, ${qLat} falls at pixel x ${((dLon * lat[1] - lon[1] * dLat) / det).toFixed(0)}, y ${((lon[0] * dLat - lat[0] * dLon) / det).toFixed(0)}`);
}

console.log(`\nGeoreference:\n${JSON.stringify(georeference, null, 2)}`);
