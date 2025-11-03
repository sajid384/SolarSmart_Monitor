'use server';
/**
 * @fileOverview An AI agent that calculates solar installation cost and payback period.
 *
 * - `analyzeRoofCosts` - A function that handles the cost analysis.
 * - `RoofCostAnalysisInput` - The input type for the `analyzeRoofCosts` function.
 * - `RoofCostAnalysisOutput` - The return type for the `analyzeRoofCosts` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const RoofCostAnalysisInputSchema = z.object({
  panelCount: z.number().describe('The estimated number of solar panels.'),
  estimatedGeneration: z
    .number()
    .describe('The estimated monthly energy generation in kWh.'),
});
export type RoofCostAnalysisInput = z.infer<typeof RoofCostAnalysisInputSchema>;

export const RoofCostAnalysisOutputSchema = z.object({
  setupCost: z
    .number()
    .describe('Estimated total setup cost in PKR, including panels, inverter, and labor.'),
  paybackPeriod: z.number().describe('Estimated payback period in years.'),
});
export type RoofCostAnalysisOutput = z.infer<
  typeof RoofCostAnalysisOutputSchema
>;

export async function analyzeRoofCosts(
  input: RoofCostAnalysisInput
): Promise<RoofCostAnalysisOutput> {
  return roofCostAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'roofCostAnalyzerPrompt',
  input: {schema: RoofCostAnalysisInputSchema},
  output: {schema: RoofCostAnalysisOutputSchema},
  prompt: `You are a financial analyst for solar installations in Pakistan.
Based on the provided data, calculate the estimated setup cost and payback period.

Current market rates in Pakistan:
- Cost per panel (including installation and wiring): 30,000 PKR
- Inverter and other hardware cost: 15,000 PKR per kW of system size (assume each panel is 0.55 kW)
- Electricity price: 25 PKR per kWh

Calculations:
1.  **Total Panel Cost:** panelCount * 30,000
2.  **System Size (kW):** panelCount * 0.55
3.  **Inverter Cost:** System Size (kW) * 15,000
4.  **Total Setup Cost:** Total Panel Cost + Inverter Cost
5.  **Annual Savings:** estimatedGeneration (monthly) * 12 * 25
6.  **Payback Period (years):** Total Setup Cost / Annual Savings

Input Data:
- Panel Count: {{panelCount}}
- Estimated Monthly Generation: {{estimatedGeneration}} kWh

Return only the structured JSON output with your final calculated numbers. Round the payback period to one decimal place. Do not add any commentary.`,
});

const roofCostAnalyzerFlow = ai.defineFlow(
  {
    name: 'roofCostAnalyzerFlow',
    inputSchema: RoofCostAnalysisInputSchema,
    outputSchema: RoofCostAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
