import type { Wildfire } from '@/lib/types';

export const getWildfireData = (): Wildfire[] => {
  // Mock data for wildfire hotspots
  return [
    { id: 'wf1', lat: 34.05, lng: -118.24, brightness: 330 },
    { id: 'wf2', lat: 34.15, lng: -118.54, brightness: 345 },
    { id: 'wf3', lat: 45.52, lng: -122.67, brightness: 320 },
    { id: 'wf4', lat: 39.73, lng: -104.99, brightness: 325 },
  ];
};
