'use server';

import { getEnergyGenerationAlert } from '@/ai/flows/intelligent-alerting-module';
import type { EnergyGenerationAlertInput, EnergyGenerationAlertOutput } from '@/ai/flows/intelligent-alerting-module';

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
