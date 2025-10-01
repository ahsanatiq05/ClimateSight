import type { DisasterAlert } from '@/lib/types';

// Mock data based on GDACS (Global Disaster Alert and Coordination System)
export const getDisasterAlerts = (): DisasterAlert[] => {
  return [
    { id: 'dc-1', type: 'Tropical Cyclone', title: 'Cyclone VAYU', severity: 'Red', date: '2024-07-20' },
    { id: 'fl-1', type: 'Flood', title: 'Floods in Bangladesh', severity: 'Orange', date: '2024-07-19' },
    { id: 'eq-1', type: 'Earthquake', title: 'M 6.2 - Japan', severity: 'Green', date: '2024-07-18' },
    { id: 'vo-1', type: 'Volcano', title: 'Mount Agung eruption', severity: 'Orange', date: '2024-07-17' },
    { id: 'wf-1', type: 'Wildfire', title: 'Fires in California', severity: 'Orange', date: '2024-07-20' },
    { id: 'ts-1', type: 'Tsunami', title: 'Tsunami warning for Pacific', severity: 'Red', date: '2024-07-18' },
  ];
};
