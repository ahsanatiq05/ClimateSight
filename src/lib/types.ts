export interface Earthquake {
  id: string;
  magnitude: number;
  place: string;
  time: number;
  tsunami: number;
  coords: {
    lat: number;
    lng: number;
  };
}

export interface Wildfire {
  id: string;
  lat: number;
  lng: number;
  brightness: number;
}

export interface DisasterAlert {
  id: string;
  type: 'Tropical Cyclone' | 'Flood' | 'Earthquake' | 'Drought' | 'Volcano' | 'Tsunami' | 'Wildfire';
  title: string;
  severity: 'Orange' | 'Red' | 'Green';
  date: string;
}

export interface MapLayers {
  wind: boolean;
  rain: boolean;
  earthquakes: boolean;
  wildfires: boolean;
  floods: boolean;
}
