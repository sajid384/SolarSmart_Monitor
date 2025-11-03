'use server';
/**
 * @fileOverview Implements an intelligent alerting module that triggers alerts based on predicted energy generation.
 *
 * - `getEnergyGenerationAlert` - A function that determines if an alert should be triggered based on predicted energy generation.
 * - `EnergyGenerationAlertInput` - The input type for the `getEnergyGenerationAlert` function.
 * - `EnergyGenerationAlertOutput` - The return type for the `getEnergyGenerationAlert` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnergyGenerationAlertInputSchema = z.object({
  predictedGeneration: z
    .number()
    .describe('The predicted energy generation in kWh.'),
  targetGeneration: z.number().describe('The target energy generation in kWh.'),
});
export type EnergyGenerationAlertInput = z.infer<
  typeof EnergyGenerationAlertInputSchema
>;

const EnergyGenerationAlertOutputSchema = z.object({
  alertType: z
    .enum(['none', 'red', 'green'])
    .describe(
      'The type of alert to trigger. Red if generation is significantly below target, green if significantly above, none otherwise.'
    ),
  alertMessage: z
    .string()
    .describe('A message describing the alert, if any.'),
});
export type EnergyGenerationAlertOutput = z.infer<
  typeof EnergyGenerationAlertOutputSchema
>;

export async function getEnergyGenerationAlert(
  input: EnergyGenerationAlertInput
): Promise<EnergyGenerationAlertOutput> {
  return energyGenerationAlertFlow(input);
}

const prompt = ai.definePrompt({
  name: 'energyGenerationAlertPrompt',
  input: {schema: EnergyGenerationAlertInputSchema},
  output: {schema: EnergyGenerationAlertOutputSchema},
  prompt: `You are an intelligent alerting system for solar energy generation.

You will receive the predicted energy generation and the target energy generation.

Based on these values, you will determine if an alert should be triggered.

If the predicted generation is less than 30% of the target generation, trigger a red alert.
If the predicted generation is greater than 80% of the target generation, trigger a green alert.
Otherwise, trigger no alert.

Predicted Generation: {{predictedGeneration}} kWh
Target Generation: {{targetGeneration}} kWh`,
});

const energyGenerationAlertFlow = ai.defineFlow(
  {
    name: 'energyGenerationAlertFlow',
    inputSchema: EnergyGenerationAlertInputSchema,
    outputSchema: EnergyGenerationAlertOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
