'use server';

/**
 * @fileOverview Flood forecast generation flow using generative AI.
 *
 * - generateFloodForecast - A function that generates a 24-hour flood forecast map.
 * - GenerateFloodForecastInput - The input type for the generateFloodForecast function.
 * - GenerateFloodForecastOutput - The return type for the generateFloodForecast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getWeatherData } from '@/services/weather-service';
import { getRiverFlowRates } from '@/services/river-flow-service';
import { getTerrainData } from '@/services/terrain-data-service';

const GenerateFloodForecastInputSchema = z.object({
  location: z.string().describe('The location for which to generate the flood forecast.'),
});
export type GenerateFloodForecastInput = z.infer<typeof GenerateFloodForecastInputSchema>;

const GenerateFloodForecastOutputSchema = z.object({
  floodForecastMap: z
    .string()
    .describe(
      'A data URI of a flood forecast map image, showing potential flood risks for the next 24 hours. The data URI must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  warningMessage: z.string().optional().describe('A warning message associated with the flood forecast.'),
});
export type GenerateFloodForecastOutput = z.infer<typeof GenerateFloodForecastOutputSchema>;

export async function generateFloodForecast(input: GenerateFloodForecastInput): Promise<GenerateFloodForecastOutput> {
  return generateFloodForecastFlow(input);
}

const generateFloodForecastPrompt = ai.definePrompt({
  name: 'generateFloodForecastPrompt',
  input: {schema: GenerateFloodForecastInputSchema},
  output: {schema: GenerateFloodForecastOutputSchema},
  prompt: `You are an expert hydrologist, and will generate a flood forecast map for the next 24 hours. The map will be based on NOAA weather data, USGS river flow rates, and terrain data.

Location: {{{location}}}

Weather Data: {{{weatherData}}}

River Flow Rates: {{{riverFlowRates}}}

Terrain Data: {{{terrainData}}}

Based on this data, generate a flood forecast map showing potential flood risks for the next 24 hours. The map should be a data URI with base64 encoding. Return a warning message if flood risks are high, otherwise leave blank.

Output the floodForecastMap and warningMessage in JSON format:

{{outputFormatInstructions}}`,
});

const generateFloodForecastFlow = ai.defineFlow(
  {
    name: 'generateFloodForecastFlow',
    inputSchema: GenerateFloodForecastInputSchema,
    outputSchema: GenerateFloodForecastOutputSchema,
  },
  async input => {
    // Fetch data from external services
    const weatherData = await getWeatherData(input.location);
    const riverFlowRates = await getRiverFlowRates(input.location);
    const terrainData = await getTerrainData(input.location);

    const {output} = await generateFloodForecastPrompt({
      ...input,
      weatherData,
      riverFlowRates,
      terrainData,
    });

    return output!;
  }
);
