import type { DisasterAlert } from '@/lib/types';

export const getDisasterAlerts = (): DisasterAlert[] => {
  // Mock data based on GDACS
  return [
    { id: 'da1', type: 'Tropical Cyclone', title: 'Cyclone VAYU', severity: 'Red', date: '2024-07-20' },
    { id: 'da2', type: 'Flood', title: 'Floods in Bangladesh', severity: 'Orange', date: '2024-07-19' },
    { id: 'da3', type: 'Earthquake', title: '6.2M Earthquake in Japan', severity: 'Green', date: '2024-07-18' },
    { id: 'da4', type: 'Volcano', title: 'Mount Agung eruption', severity: 'Orange', date: '2024-07-17' },
  ];
};
