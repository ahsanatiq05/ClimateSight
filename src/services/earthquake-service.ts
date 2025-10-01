import type { Earthquake } from '@/lib/types';

export const getEarthquakeData = (): Earthquake[] => {
  // Mock data based on USGS GeoJSON feed structure
  return [
    { id: 'eq1', magnitude: 5.8, place: '12km N of San Francisco, CA', time: Date.now() - 1000 * 60 * 5, tsunami: 0, coords: { lat: 37.88, lng: -122.45 } },
    { id: 'eq2', magnitude: 6.2, place: '200km W of Tokyo, Japan', time: Date.now() - 1000 * 60 * 30, tsunami: 1, coords: { lat: 35.68, lng: 137.66 } },
    { id: 'eq3', magnitude: 4.5, place: 'Oklahoma City, OK', time: Date.now() - 1000 * 60 * 120, tsunami: 0, coords: { lat: 35.46, lng: -97.51 } },
    { id: 'eq4', magnitude: 7.1, place: 'off coast of Chile', time: Date.now() - 1000 * 60 * 180, tsunami: 1, coords: { lat: -33.44, lng: -75.74 } },
  ];
};
