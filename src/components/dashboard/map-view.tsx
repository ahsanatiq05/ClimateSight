'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { MapLayers } from '@/lib/types';
import { getEarthquakeData } from '@/services/earthquake-service';
import { getWildfireData } from '@/services/wildfire-service';
import { getFloodZoneData } from '@/services/flood-data-service';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind } from 'lucide-react';

interface MapViewProps {
  layers: MapLayers;
}

const mapProjection = (lat: number, lng: number) => {
    // A simple Mercator-like projection
    const x = (lng + 180) / 360 * 100;
    const y = (90 - lat) / 180 * 100;
    return { x, y };
}

export default function MapView({ layers }: MapViewProps) {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-background');
  const [earthquakes, setEarthquakes] = useState<any[]>([]);
  const [wildfires, setWildfires] = useState<any[]>([]);
  const [floodZones, setFloodZones] = useState<any[]>([]);
  const [windData, setWindData] = useState<any[]>([]);

  useEffect(() => {
    // Generate positions on client to avoid hydration mismatch
    const eqData = getEarthquakeData().map(e => ({ ...e, ...mapProjection(e.coords.lat, e.coords.lng) }));
    setEarthquakes(eqData);

    const wfData = getWildfireData().map(w => ({ ...w, ...mapProjection(w.lat, w.lng) }));
    setWildfires(wfData);

    const fzData = getFloodZoneData().map(fz => fz.map(p => mapProjection(p.lat, p.lng)));
    setFloodZones(fzData);
    
    setWindData(Array.from({ length: 30 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      rotation: Math.random() * 360,
      size: 12 + Math.random() * 20
    })));
  }, []);

  if (!mapImage) return <div className="flex h-full w-full items-center justify-center bg-muted">Map not available.</div>;

  return (
    <div className="relative h-full w-full overflow-hidden bg-background">
      <Image
        src={mapImage.imageUrl}
        alt={mapImage.description}
        fill
        className="object-cover"
        data-ai-hint={mapImage.imageHint}
        priority
      />
      <div className="absolute inset-0 bg-black/40" />

      <AnimatePresence>
        {layers.earthquakes && earthquakes.map(eq => (
          <motion.div
            key={eq.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ top: `${eq.y}%`, left: `${eq.x}%` }}
            title={`${eq.magnitude.toFixed(1)} magnitude: ${eq.place}`}
          >
            <div className="relative flex items-center justify-center">
              <div
                className="absolute animate-ping rounded-full bg-destructive/50"
                style={{ width: `${eq.magnitude * 8}px`, height: `${eq.magnitude * 8}px` }}
              />
              <div
                className="rounded-full border-2 border-destructive-foreground bg-destructive"
                style={{ width: `${eq.magnitude * 3}px`, height: `${eq.magnitude * 3}px` }}
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {layers.wildfires && wildfires.map(wf => (
          <motion.div
            key={wf.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ top: `${wf.y}%`, left: `${wf.x}%` }}
            title="Wildfire Hotspot"
          >
            <div className="relative flex items-center justify-center">
                <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300 shadow-[0_0_6px_2px_#f59e0b]" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      
      <AnimatePresence>
        {layers.wind && windData.map((wind, i) => (
          <motion.div
            key={`wind-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6, transition: { delay: i * 0.02 } }}
            exit={{ opacity: 0 }}
            className="absolute text-background"
            style={{ top: `${wind.y}%`, left: `${wind.x}%`, transform: `rotate(${wind.rotation}deg)` }}
            title="Wind"
          >
            <Wind style={{width: `${wind.size}px`, height: `${wind.size}px`}} />
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {layers.floods && (
          <motion.svg
            width="100%"
            height="100%"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {floodZones.map((zone, i) => (
              <polygon
                key={`floodzone-${i}`}
                points={zone.map((p: {x: number, y: number}) => `${p.x}%,${p.y}%`).join(' ')}
                className="fill-blue-500/50 stroke-blue-300/70 stroke-[0.5]"
              />
            ))}
          </motion.svg>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {layers.rain && (
           <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/subtle-rain.png')] mix-blend-screen" 
            title="Rainfall"
          />
        )}
      </AnimatePresence>

    </div>
  );
}
