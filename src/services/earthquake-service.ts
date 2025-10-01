import type { Earthquake } from '@/lib/types';

// Mock service based on USGS GeoJSON feed: https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson
export const getEarthquakeData = (): Earthquake[] => {
  // Mock data emulating the structure from the USGS feed.
  const mockFeatures = [
    {
      type: "Feature",
      properties: {
        mag: 5.8,
        place: "12km N of San Francisco, CA",
        time: Date.now() - 1000 * 60 * 5,
        tsunami: 0,
        type: "earthquake",
      },
      geometry: {
        type: "Point",
        coordinates: [-122.45, 37.88, 10.0] // lng, lat, depth
      },
      id: "us7000l7bn"
    },
    {
      type: "Feature",
      properties: {
        mag: 6.2,
        place: "200km W of Tokyo, Japan",
        time: Date.now() - 1000 * 60 * 30,
        tsunami: 1,
        type: "earthquake",
      },
      geometry: {
        type: "Point",
        coordinates: [137.66, 35.68, 25.0]
      },
      id: "us7000l7bo"
    },
    {
      type: "Feature",
      properties: {
        mag: 4.5,
        place: "Oklahoma City, OK",
        time: Date.now() - 1000 * 60 * 120,
        tsunami: 0,
        type: "earthquake",
      },
      geometry: {
        type: "Point",
        coordinates: [-97.51, 35.46, 5.0]
      },
      id: "us7000l7bp"
    },
    {
        type: "Feature",
        properties: {
          mag: 7.1,
          place: "off coast of Chile",
          time: Date.now() - 1000 * 60 * 180,
          tsunami: 1,
          type: "earthquake",
        },
        geometry: {
          type: "Point",
          coordinates: [-75.74, -33.44, 20.0]
        },
        id: "us7000l7bq"
    }
  ];

  return mockFeatures.map(feature => ({
    id: feature.id,
    magnitude: feature.properties.mag,
    place: feature.properties.place,
    time: feature.properties.time,
    tsunami: feature.properties.tsunami,
    coords: {
      lng: feature.geometry.coordinates[0],
      lat: feature.geometry.coordinates[1],
    }
  }));
};
