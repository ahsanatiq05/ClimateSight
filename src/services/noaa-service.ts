// Service for NOAA climate data
const BASE_URL = 'https://www.ncei.noaa.gov/cdo-web/api/v2';

// A sample function to get daily summaries.
// The NOAA API is complex, so you may need to adjust this based on the exact data you need.
export const getRainfallData = async (locationId: string, startDate: string, endDate: string) => {
  if (!process.env.NEXT_PUBLIC_NOAA_API_TOKEN) {
    console.warn('NOAA API token is not configured. Returning mock data.');
    // Return mock data on failure
    return [
      { date: '2024-07-20T00:00:00', datatype: 'PRCP', station: 'GHCND:USW00094728', value: 5 },
      { date: '2024-07-21T00:00:00', datatype: 'PRCP', station: 'GHCND:USW00094728', value: 12 },
    ];
  }

  const token = process.env.NEXT_PUBLIC_NOAA_API_TOKEN;
  // GHCND is the "Daily Summaries" dataset. PRCP is precipitation.
  const url = `${BASE_URL}/data?datasetid=GHCND&datatypeid=PRCP&locationid=${locationId}&startdate=${startDate}&enddate=${endDate}&limit=1000`;

  try {
    const response = await fetch(url, {
      headers: {
        token,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Failed to fetch NOAA data: ${errorData.message}`);
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching NOAA data:', error);
    // Return mock data on failure
    return [
      { date: '2024-07-20T00:00:00', datatype: 'PRCP', station: 'GHCND:USW00094728', value: 5 },
      { date: '2024-07-21T00:00:00', datatype: 'PRCP', station: 'GHCND:USW00094728', value: 12 },
    ];
  }
};
