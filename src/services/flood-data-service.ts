// Mock service for flood data
export const getFloodZoneData = () => {
  // Returns an array of polygons (arrays of lat/lng coordinates)
  return [
    [ // Polygon 1 (e.g., around New Orleans)
      { lat: 29.95, lng: -90.07 },
      { lat: 30.00, lng: -90.05 },
      { lat: 29.98, lng: -89.95 },
      { lat: 29.92, lng: -90.00 },
    ],
    [ // Polygon 2 (e.g., coastal area Florida)
      { lat: 25.76, lng: -80.19 },
      { lat: 25.79, lng: -80.15 },
      { lat: 25.77, lng: -80.13 },
      { lat: 25.74, lng: -80.17 },
    ],
  ];
};
