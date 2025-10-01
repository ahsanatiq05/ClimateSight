# **App Name**: ClimateSight

## Core Features:

- Real-time Disaster Awareness: Aggregate real-time disaster data from NASA Earthdata/Earth Engine (satellite imagery for flood zones, rainfall, vegetation index, NDWI), NOAA & OpenWeatherMap APIs (live wind, rain, temperature, and cloud overlays), USGS live GeoJSON feeds (earthquakes) and GDACS (global disaster alerts).
- Map Visualization: Visualize disaster data on a base map (Mapbox GL JS or OpenStreetMap + Leaflet) with overlays for wind direction (arrows), cloud/rainfall (heatmaps), earthquake epicenters (icons scaled by magnitude), flood risk zones (blue polygons), and wildfire hotspots (red heat dots).
- Crowdsourced Reports: Enable users to submit disaster sightings, photos, or warnings via a 'Report Disaster' button that feeds into the application.
- AI-Powered Flood Prediction (Prototype): Generate a 24-hour flood forecast map using generative AI, as a tool incorporating NOAA weather data, USGS river flow rates, and terrain data.
- Alert Panel: Display live warnings and early warnings based on real-time data and AI predictions. Integrate Firebase Cloud Messaging for push notifications to users in affected areas.
- Layer Toggles: Provide smooth UI toggles for overlay layers (wind, floods, earthquakes, wildfires) to allow users to customize the map view.

## Style Guidelines:

- Primary color: Dark teal (#468499), to evoke a sense of natural stewardship, and connection to the Earth.
- Background color: Very dark gray (#242629).
- Accent color: Yellow-orange (#D6844D), reminiscent of hazard warnings.
- Body and headline font: 'Inter', a grotesque-style sans-serif with a modern, machined, objective, neutral look; suitable for both headlines and body text.
- Use clear and concise icons to represent different types of disasters, ensuring they are easily distinguishable on the map.
- Design a clean and intuitive layout with map overlays, alert panels, and report buttons easily accessible and navigable.
- Implement subtle animations for map updates and alerts to draw user attention without being intrusive.