import React from 'react';
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";
import { getDisasterAlerts } from "@/services/disaster-alert-service";
import { cn } from "@/lib/utils";
import { AlertTriangle, Sun, Waves, Mountain, Zap, Speaker, Flame } from "lucide-react";
import type { DisasterAlert } from '@/lib/types';

const iconMap: Record<DisasterAlert['type'], React.ElementType> = {
  'Tropical Cyclone': Zap,
  'Flood': Waves,
  'Earthquake': AlertTriangle,
  'Drought': Sun,
  'Volcano': Mountain,
  'Tsunami': Speaker,
  'Wildfire': Flame,
};

const severityColorMap = {
  Red: 'bg-destructive/20 text-destructive',
  Orange: 'bg-orange-400/20 text-orange-400',
  Green: 'bg-green-400/20 text-green-400',
};

export default function AlertPanel() {
  const alerts = getDisasterAlerts();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Live Alerts</SidebarGroupLabel>
      <SidebarMenu>
        {alerts.map(alert => {
          const IconComponent = iconMap[alert.type];
          return (
            <SidebarMenuItem key={alert.id}>
              <div className="flex w-full items-start gap-3 rounded-md p-2 text-sm">
                  <div className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full mt-0.5",
                    severityColorMap[alert.severity]
                  )}>
                    <IconComponent className="size-4" />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-medium leading-tight">{alert.title}</p>
                    <p className="text-xs text-muted-foreground">{alert.date}</p>
                  </div>
              </div>
            </SidebarMenuItem>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}
