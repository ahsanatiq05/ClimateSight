'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  SidebarFooter
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import AlertPanel from "@/components/dashboard/alert-panel";
import LayerToggles from "@/components/dashboard/layer-toggles";
import FloodForecast from "@/components/dashboard/flood-forecast";
import ReportDisasterDialog from "@/components/dashboard/report-disaster-dialog";
import { Globe, User } from "lucide-react";
import type { MapLayers } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const MapView = dynamic(() => import('@/components/dashboard/map-view'), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});

export default function Home() {
  const [layers, setLayers] = useState<MapLayers>({
    wind: true,
    rain: false,
    earthquakes: true,
    wildfires: true,
    floods: false,
  });

  const toggleLayer = (layer: keyof MapLayers) => {
    setLayers(prev => ({...prev, [layer]: !prev[layer]}));
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <Globe className="size-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">ClimateSight</span>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <LayerToggles layers={layers} onToggleLayer={toggleLayer} />
          <Separator className="my-4" />
          <AlertPanel />
        </SidebarContent>

        <SidebarFooter>
          <FloodForecast />
          <ReportDisasterDialog />
          <Separator className="my-2" />
          <div className="flex items-center gap-3 px-2 py-1">
            <Avatar className="size-8">
              <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User" />
              <AvatarFallback><User size={16} /></AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">Guest User</span>
              <span className="text-xs text-muted-foreground">View-only mode</span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm lg:justify-end">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-lg font-semibold lg:hidden">ClimateSight</h1>
            <p className="text-sm text-muted-foreground">Real-time global disaster monitoring</p>
        </header>
        <main className="flex-1" style={{height: 'calc(100vh - 3.5rem)'}}>
          <MapView layers={layers} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
