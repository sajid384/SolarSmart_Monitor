'use server';
/**
 * @fileOverview An AI agent that analyzes rooftop images for solar panel installation.
 *
 * - `analyzeRooftop` - A function that handles the roof analysis.
 * - `RoofAnalysisInput` - The input type for the `analyzeRooftop` function.
 * - `RoofAnalysisOutput` - The return type for the `analyzeRooftop` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoofAnalysisInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a rooftop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type RoofAnalysisInput = z.infer<typeof RoofAnalysisInputSchema>;

const RoofAnalysisOutputSchema = z.object({
  usableArea: z
    .number()
    .describe('Estimated usable rooftop area in square meters, excluding obstructions.'),
  panelCount: z
    .number()
    .describe('Estimated number of solar panels that can be installed.'),
  estimatedGeneration: z
    .number()
    .describe('Simulated potential annual energy generation in kWh.'),
});
export type RoofAnalysisOutput = z.infer<typeof RoofAnalysisOutputSchema>;

export async function analyzeRooftop(
  input: RoofAnalysisInput
): Promise<RoofAnalysisOutput> {
  return roofAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'roofAnalyzerPrompt',
  input: {schema: RoofAnalysisInputSchema},
  output: {schema: RoofAnalysisOutputSchema},
  prompt: `You are a solar installation expert. Analyze the following rooftop image.
Your goal is to estimate the potential for solar panel installation.

Image: {{media url=photoDataUri}}

Based on the image, provide the following estimations:
1.  **Usable Area (in square meters):** Identify the flat, unobstructed areas suitable for solar panels.
2.  **Panel Count:** Assuming a standard panel size of 1.7m x 1m (1.7 sq-m), calculate how many panels could fit in the usable area.
3.  **Estimated Annual Generation (in kWh):** Assume a conservative estimate of 450 kWh per panel per year.

Return only the structured JSON output with your simulated numbers. Do not add any commentary.
If the image is not a rooftop, return all values as 0.`,
});

const roofAnalyzerFlow = ai.defineFlow(
  {
    name: 'roofAnalyzerFlow',
    inputSchema: RoofAnalysisInputSchema,
    outputSchema: RoofAnalysisOutputSchema,
  },
  async input => {
    // In a real app, you might add steps here to validate the image
    // or call other services before prompting the model.
    const {output} = await prompt(input);
    return output!;
  }
);
