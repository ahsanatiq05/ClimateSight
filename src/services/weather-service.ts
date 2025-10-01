// Mock service for weather data (NOAA, OpenWeatherMap)
export const getWeatherData = async (location: string) => {
    return Promise.resolve(JSON.stringify({
        location,
        temperature: "15°C",
        wind: "10km/h N",
        precipitation: "2mm",
        cloudCover: "75%",
        forecast: "Rain expected in the next 6 hours."
    }));
};
