'use server';
/**
 * @fileOverview Provides AI-powered suggestions for solar panel maintenance.
 *
 * - `getSmartSuggestion` - A function that returns a maintenance suggestion based on energy output.
 * - `SmartSuggestionInput` - The input type for the `getSmartSuggestion` function.
 * - `SmartSuggestionOutput` - The return type for the `getSmartSuggestion` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartSuggestionInputSchema = z.object({
  currentOutput: z.number().describe('The current energy output in kWh.'),
  historicalAverage: z
    .number()
    .describe('The historical average output for this time of day/year in kWh.'),
  efficiency: z
    .enum(['High', 'Medium', 'Low'])
    .describe('The current sunlight efficiency.'),
});
export type SmartSuggestionInput = z.infer<typeof SmartSuggestionInputSchema>;

const SmartSuggestionOutputSchema = z.object({
  suggestion: z
    .string()
    .describe(
      'A maintenance or cleaning suggestion if output is low, or an encouraging message if performance is good.'
    ),
});
export type SmartSuggestionOutput = z.infer<typeof SmartSuggestionOutputSchema>;

export async function getSmartSuggestion(
  input: SmartSuggestionInput
): Promise<SmartSuggestionOutput> {
  return smartSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartSuggestionPrompt',
  input: {schema: SmartSuggestionInputSchema},
  output: {schema: SmartSuggestionOutputSchema},
  prompt: `You are an AI assistant for a university's solar panel dashboard.
Your task is to provide a smart suggestion based on the system's performance.

Analyze the following data:
- Current Output: {{currentOutput}} kWh
- Historical Average: {{historicalAverage}} kWh
- Sunlight Efficiency: {{efficiency}}

If the current output is less than 70% of the historical average, and sunlight efficiency is 'High' or 'Medium', suggest panel cleaning or a maintenance check.
If the output is low but efficiency is also 'Low', mention that the weather is the likely cause.
If performance is normal or better, provide a brief, encouraging message about the energy savings.

Keep the suggestion concise and actionable (max 2 sentences).`,
});

const smartSuggestionFlow = ai.defineFlow(
  {
    name: 'smartSuggestionFlow',
    inputSchema: SmartSuggestionInputSchema,
    outputSchema: SmartSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
