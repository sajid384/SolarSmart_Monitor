export type UserRole = 'Admin' | 'User';

export interface UserProfile {
  uid: string;
  email: string | null;
  role: UserRole;
  name: string | null;
}

export interface SolarData {
  powerGenerated: number;
  energyConsumed: number;
  moneySaved: number;
  co2Reduced: number;
  timestamp: any;
}

export type SunlightEfficiency = 'High' | 'Medium' | 'Low';

export interface WeatherData {
  temperature: number;
  windSpeed: number;
  humidity: number;
  sunlightEfficiency: SunlightEfficiency;
}

export interface RoofAnalysis {
  id: string;
  imageUrl: string;
  usableArea: number;
  panelCount: number;
  estimatedGeneration: number;
  analysisDate: any;
  setupCost?: number;
  paybackPeriod?: number;
}
