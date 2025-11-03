'use server';

import { getEnergyGenerationAlert } from '@/ai/flows/intelligent-alerting-module';
import type { EnergyGenerationAlertInput, EnergyGenerationAlertOutput } from '@/ai/flows/intelligent-alerting-module';
import { getSmartSuggestion, type SmartSuggestionInput, type SmartSuggestionOutput } from '@/ai/flows/smart-suggestion-flow';
import { analyzeRooftop, type RoofAnalysisInput, type RoofAnalysisOutput } from '@/ai/flows/roof-analyzer-flow';
import { analyzeRoofCosts, type RoofCostAnalysisInput, type RoofCostAnalysisOutput } from '@/ai/flows/roof-cost-analyzer-flow';


export async function fetchEnergyAlert(input: EnergyGenerationAlertInput): Promise<EnergyGenerationAlertOutput> {
    try {
        const result = await getEnergyGenerationAlert(input);
        return result;
    } catch (error) {
        console.error("Error fetching energy alert:", error);
        return {
            alertType: 'none',
            alertMessage: 'Could not fetch alert status.'
        };
    }
}

export async function fetchSmartSuggestion(input: SmartSuggestionInput): Promise<SmartSuggestionOutput> {
    try {
        const result = await getSmartSuggestion(input);
        return result;
    } catch (error) {
        console.error("Error fetching smart suggestion:", error);
        return {
            suggestion: 'Could not fetch AI suggestion.'
        };
    }
}

export async function fetchRoofAnalysis(input: RoofAnalysisInput): Promise<RoofAnalysisOutput> {
    try {
        const result = await analyzeRooftop(input);
        return result;
    } catch (error) {
        console.error("Error fetching roof analysis:", error);
        return {
            usableArea: 0,
            panelCount: 0,
            estimatedGeneration: 0,
        }
    }
}

export async function fetchRoofCostAnalysis(input: RoofCostAnalysisInput): Promise<RoofCostAnalysisOutput> {
    try {
        const result = await analyzeRoofCosts(input);
        return result;
    } catch (error) {
        console.error("Error fetching roof cost analysis:", error);
        return {
            setupCost: 0,
            paybackPeriod: 0,
        }
    }
}
