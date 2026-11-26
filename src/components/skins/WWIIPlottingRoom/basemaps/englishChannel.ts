import type { Basemap } from './types';

const BRITAIN: [number, number][] = [
  [-4.1, 52.9], [-4.05, 52.55], [-4.7, 52.1], [-5.3, 51.9], [-5.1, 51.65], [-4.2, 51.55], [-3.2, 51.4],
  [-2.7, 51.55], [-2.5, 51.72], [-2.75, 51.48], [-3.0, 51.22], [-4.1, 51.2], [-4.55, 51.0], [-5.0, 50.55],
  [-5.5, 50.2], [-5.71, 50.07], [-5.2, 49.96], [-5.05, 50.15], [-4.14, 50.36], [-3.64, 50.22], [-3.5, 50.45],
  [-3.41, 50.62], [-2.94, 50.72], [-2.46, 50.51], [-2.45, 50.61], [-2.06, 50.58], [-1.98, 50.71],
  [-1.55, 50.75], [-1.4, 50.9], [-1.09, 50.8], [-0.79, 50.72], [-0.14, 50.82], [0.25, 50.74], [0.57, 50.85],
  [0.98, 50.91], [1.18, 51.08], [1.32, 51.13], [1.4, 51.22], [1.44, 51.37], [1.02, 51.36], [0.75, 51.44],
  [0.45, 51.47], [0.72, 51.53], [0.95, 51.6], [1.15, 51.78], [1.29, 51.94], [1.57, 52.08], [1.75, 52.5],
  [1.7, 52.9],
];

const ISLE_OF_WIGHT: [number, number][] = [
  [-1.3, 50.77], [-1.1, 50.73], [-1.07, 50.69], [-1.3, 50.58], [-1.59, 50.66], [-1.5, 50.71],
];

const CONTINENT: [number, number][] = [
  [3.9, 51.6], [3.55, 51.45], [3.2, 51.35], [2.92, 51.23], [2.37, 51.05], [1.85, 50.97], [1.58, 50.87],
  [1.59, 50.73], [1.58, 50.52], [1.55, 50.22], [1.37, 50.06], [1.08, 49.93], [0.37, 49.76], [0.16, 49.68],
  [0.1, 49.49], [0.45, 49.44], [0.23, 49.42], [0.07, 49.36], [-0.12, 49.29], [-0.25, 49.28], [-0.46, 49.34],
  [-0.62, 49.34], [-0.75, 49.35], [-0.99, 49.4], [-1.04, 49.39], [-1.15, 49.35], [-1.18, 49.42],
  [-1.29, 49.52], [-1.27, 49.59], [-1.25, 49.7], [-1.62, 49.65], [-1.94, 49.72], [-1.8, 49.37],
  [-1.6, 48.84], [-1.51, 48.64], [-1.85, 48.68], [-2.02, 48.65], [-2.32, 48.68], [-2.72, 48.53],
  [-3.02, 48.83], [-3.45, 48.83], [-3.98, 48.73], [-4.6, 48.6], [-4.79, 48.42], [-4.6, 48.33],
  [-4.73, 48.04], [-4.3, 47.8], [-3.4, 47.7], [-2.8, 47.5], [-2.5, 47.0], [4.6, 47.0], [4.6, 51.6],
];

const island = (lon: number, lat: number, rx: number, ry: number): [number, number][] =>
  Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return [lon + Math.cos(a) * rx, lat + Math.sin(a) * ry] as [number, number];
  });

/**
 * Hand-simplified coastline for the Channel theater, as [lon, lat] rings.
 * Good to a few kilometres: right for a plotting table, not for navigation.
 * Rings run past the frame so land fills to the map edge.
 */
export const ENGLISH_CHANNEL: Basemap = {
  origin: { lat: 50, lon: -1 },
  bounds: { west: -6.2, east: 4.2, south: 47.6, north: 52.5 },
  land: [BRITAIN, ISLE_OF_WIGHT, CONTINENT, island(-2.13, 49.21, 0.1, 0.045), island(-2.58, 49.46, 0.07, 0.04), island(-2.2, 49.71, 0.04, 0.02)],
  places: [
    { name: 'English Channel', lat: 50.05, lon: -2.3, minZoom: 0, sea: true },
    { name: 'Bay of the Seine', lat: 49.62, lon: -0.55, minZoom: 2.4, sea: true },
    { name: 'Straits of Dover', lat: 51.0, lon: 1.45, minZoom: 2.4, sea: true },
    { name: 'London', lat: 51.5, lon: -0.12, minZoom: 0 },
    { name: 'Portsmouth', lat: 50.8, lon: -1.09, minZoom: 1.6 },
    { name: 'Plymouth', lat: 50.37, lon: -4.14, minZoom: 1.2 },
    { name: 'Portland', lat: 50.57, lon: -2.44, minZoom: 1.6 },
    { name: 'Dover', lat: 51.13, lon: 1.31, minZoom: 1.2 },
    { name: 'Calais', lat: 50.95, lon: 1.86, minZoom: 1.2 },
    { name: 'Le Havre', lat: 49.49, lon: 0.11, minZoom: 1.2 },
    { name: 'Cherbourg', lat: 49.64, lon: -1.62, minZoom: 1.2 },
    { name: 'Caen', lat: 49.18, lon: -0.37, minZoom: 1.6 },
    { name: 'St-Lô', lat: 49.115, lon: -1.09, minZoom: 3 },
    { name: 'Bayeux', lat: 49.277, lon: -0.703, minZoom: 3.4 },
    { name: 'Carentan', lat: 49.303, lon: -1.243, minZoom: 3.4 },
    { name: 'Paris', lat: 48.86, lon: 2.35, minZoom: 0 },
    { name: 'Rennes', lat: 48.11, lon: -1.68, minZoom: 1.6 },
    { name: 'Brest', lat: 48.39, lon: -4.49, minZoom: 1.2 },
  ],
};
