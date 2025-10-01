'use client';

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";
import type { MapLayers } from "@/lib/types";
import { Wind, CloudRain, ShieldAlert, Flame, Waves } from "lucide-react";
import React from "react";

interface LayerTogglesProps {
  layers: MapLayers;
  onToggleLayer: (layer: keyof MapLayers) => void;
}

const layerConfig = [
  { id: 'wind', label: 'Wind', icon: Wind },
  { id: 'rain', label: 'Rainfall', icon: CloudRain },
  { id: 'earthquakes', label: 'Earthquakes', icon: ShieldAlert },
  { id: 'wildfires', label: 'Wildfires', icon: Flame },
  { id: 'floods', label: 'Flood Zones', icon: Waves },
] as const;

export default function LayerToggles({ layers, onToggleLayer }: LayerTogglesProps) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Map Layers</SidebarGroupLabel>
      <SidebarMenu>
        {layerConfig.map(layer => (
          <SidebarMenuItem key={layer.id} className="p-0">
            <div className="flex w-full items-center justify-between rounded-md p-2">
              <div className="flex items-center gap-3">
                <layer.icon className="size-4 text-muted-foreground" />
                <Label htmlFor={layer.id} className="cursor-pointer text-sm font-normal">{layer.label}</Label>
              </div>
              <Switch
                id={layer.id}
                checked={layers[layer.id]}
                onCheckedChange={() => onToggleLayer(layer.id)}
              />
            </div>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
