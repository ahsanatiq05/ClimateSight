'use client';
import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polygon, LayerGroup } from 'react-leaflet';
import L from 'leaflet';
import type { MapLayers } from '@/lib/types';
import { getEarthquakeData } from '@/services/earthquake-service';
import { getWildfireData } from '@/services/wildfire-service';
import { getFloodZoneData } from '@/services/flood-data-service';
import { Flame, Waves, Wind } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


// Fix for default icon path in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


const wildfireIcon = new L.Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="orange" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2z"/><path d="M11.783 15.854c-1.12 0-2.315-.416-3.43-1.25a6.012 6.012 0 0 1-2.435-3.083 5.987 5.987 0 0 1-1.834-4.571c.029-1.42.34-2.821.918-4.11a.5.5 0 0 1 .85.49c-.523 1.152-.822 2.433-.804 3.75.014.835.25 1.66.68 2.4.444.76.99 1.43 1.613 1.98s1.316.983 2.067 1.294a5.216 5.216 0 0 0 2.918.062c.594-.213 1.155-.525 1.67-.918.514-.393.97-.86 1.362-1.385.391-.525.71-1.1.95-1.708.238-.608.395-1.25.466-1.9.07-.65.05-1.3-.06-1.95a.5.5 0 0 1 .98-.2c.13.75.15 1.5.08 2.25a5.114 5.114 0 0 1-.54 2.19c-.316.68-.72 1.31-1.2 1.85-.48.54-1.03.99-1.63 1.33a5.55 5.55 0 0 1-3.73.51z"/></svg>')}`,
    iconSize: [24, 24],
});

interface MapViewProps {
  layers: MapLayers;
}

export default function MapView({ layers }: MapViewProps) {
  const [isClient, setIsClient] = useState(false);
  const [earthquakes, setEarthquakes] = useState<any[]>([]);
  const [wildfires, setWildfires] = useState<any[]>([]);
  const [floodZones, setFloodZones] = useState<any[]>([]);
  const [windData, setWindData] = useState<any[]>([]);

  useEffect(() => {
    setIsClient(true);
    // Generate positions on client to avoid hydration mismatch
    setEarthquakes(getEarthquakeData());
    setWildfires(getWildfireData());
    setFloodZones(getFloodZoneData());
    
    setWindData(Array.from({ length: 30 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      rotation: Math.random() * 360,
      size: 12 + Math.random() * 20
    })));
  }, []);

  if (!isClient) {
    return <div className="flex h-full w-full items-center justify-center bg-muted">Loading map...</div>;
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-background">
      <MapContainer center={[20, 0]} zoom={2} style={{ height: '100%', width: '100%', backgroundColor: '#18181b' }}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        <LayerGroup>
            {layers.earthquakes && earthquakes.map(eq => (
                <Circle
                    key={eq.id}
                    center={[eq.coords.lat, eq.coords.lng]}
                    pathOptions={{ color: 'red', fillColor: '#f03', fillOpacity: 0.5 }}
                    radius={eq.magnitude * 20000}
                >
                    <Popup>
                        Magnitude {eq.magnitude.toFixed(1)}: {eq.place}
                    </Popup>
                </Circle>
            ))}
        </LayerGroup>

        <LayerGroup>
            {layers.wildfires && wildfires.map(wf => (
                <Marker key={wf.id} position={[wf.lat, wf.lng]} icon={wildfireIcon}>
                    <Popup>
                        Wildfire Hotspot. Brightness: {wf.brightness}K
                    </Popup>
                </Marker>
            ))}
        </LayerGroup>

        <LayerGroup>
            {layers.floods && floodZones.map((zone, i) => (
                <Polygon 
                    key={`floodzone-${i}`} 
                    pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.3 }} 
                    positions={zone.map((p: {lat: number, lng: number}) => [p.lat, p.lng])}
                >
                    <Popup>Potential Flood Zone</Popup>
                </Polygon>
            ))}
        </LayerGroup>
      </MapContainer>
      
      <AnimatePresence>
        {layers.rain && (
           <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/subtle-rain.png')] mix-blend-screen" 
            title="Rainfall"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {layers.wind && windData.map((wind, i) => (
          <motion.div
            key={`wind-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6, transition: { delay: i * 0.02 } }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute text-white"
            style={{ top: `${wind.y}%`, left: `${wind.x}%`, transform: `rotate(${wind.rotation}deg)` }}
            title="Wind"
          >
            <Wind style={{width: `${wind.size}px`, height: `${wind.size}px`}} />
          </motion.div>
        ))}
      </AnimatePresence>

    </div>
  );
}
