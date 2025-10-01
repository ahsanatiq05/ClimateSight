'use server';

import { generateFloodForecast } from '@/ai/flows/generate-flood-forecast';
import { z } from 'zod';

const locationSchema = z.string().min(3, { message: 'Location must be at least 3 characters long.' });

type FormState = {
  data?: {
    floodForecastMap: string;
    warningMessage?: string;
  };
  error?: string;
} | undefined;


export async function getFloodForecastAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const location = formData.get('location');

  const validatedFields = locationSchema.safeParse(location);

  if (!validatedFields.success) {
    return {
      error: 'Invalid location. Please enter at least 3 characters.',
    };
  }
  
  try {
    const result = await generateFloodForecast({ location: validatedFields.data });
    return { data: result };
  } catch (error) {
    console.error('Flood forecast generation failed:', error);
    return { error: 'Failed to generate flood forecast. Please try again later.' };
  }
}
