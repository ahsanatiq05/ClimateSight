// Service for weather data (OpenWeatherMap)
export const getWeatherData = async (location: string) => {
  if (!process.env.NEXT_PUBLIC_OPENWEATHERMAP_API_KEY) {
    console.warn('OpenWeatherMap API key is not configured. Returning mock data.');
     return JSON.stringify({
        location,
        temperature: "15°C",
        wind: "10km/h N",
        precipitation: "2mm",
        cloudCover: "75%",
        forecast: "Rain expected in the next 6 hours. (API fallback)"
    });
  }

  const apiKey = process.env.NEXT_PUBLIC_OPENWEATHERMAP_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Failed to fetch weather data: ${errorData.message}`);
    }
    const data = await response.json();

    const weatherInfo = {
      location: data.name,
      temperature: `${data.main.temp}°C`,
      wind: `${data.wind.speed} m/s ${data.wind.deg}°`,
      precipitation: data.rain ? `${data.rain['1h'] || 0}mm` : '0mm',
      cloudCover: `${data.clouds.all}%`,
      description: data.weather[0]?.description || 'No description',
    };
    
    return JSON.stringify(weatherInfo, null, 2);
  } catch (error) {
    console.error('Error fetching weather data:', error);
    // Fallback to mock data in case of an API error
    return JSON.stringify({
        location,
        temperature: "15°C",
        wind: "10km/h N",
        precipitation: "2mm",
        cloudCover: "75%",
        forecast: "Rain expected in the next 6 hours. (API fallback)"
    });
  }
};
