import { ChartDataPoint, SolarData, WeatherData, SunlightEfficiency } from "./types";

let currentGeneration = 50;
let currentConsumption = 40;

// Function to get "real-time" data
export const getRealTimeData = (): SolarData => {
  // Simulate fluctuations
  currentGeneration += (Math.random() - 0.45) * 5;
  currentConsumption += (Math.random() - 0.4) * 3;

  if (currentGeneration < 10) currentGeneration = 10;
  if (currentConsumption < 5) currentConsumption = 5;
  
  const moneySaved = currentGeneration * 15; // Assuming 15 PKR per kWh
  const co2Reduced = currentGeneration * 0.7; // Assuming 0.7 kg CO2 per kWh

  return {
    powerGenerated: parseFloat(currentGeneration.toFixed(2)),
    powerConsumed: parseFloat(currentConsumption.toFixed(2)),
    moneySaved: parseFloat(moneySaved.toFixed(2)),
    co2Reduced: parseFloat(co2Reduced.toFixed(2)),
    timestamp: new Date(),
  };
};

// Data for daily chart
export const getDailyData = (): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0');
    // Simulate a solar curve
    const solarCurve = Math.max(0, Math.sin((i - 5) * (Math.PI / 14)) * 100);
    data.push({
      time: `${hour}:00`,
      generated: parseFloat((solarCurve + (Math.random() * 10)).toFixed(1)),
      consumed: parseFloat((20 + (Math.random() * 15)).toFixed(1)),
    });
  }
  return data;
};

// Data for weekly chart
export const getWeeklyData = (): ChartDataPoint[] => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(day => ({
    time: day,
    generated: parseFloat((400 + Math.random() * 200).toFixed(1)),
    consumed: parseFloat((300 + Math.random() * 150).toFixed(1)),
  }));
};

export const getTotalImpactData = () => {
    // These are simplified totals for demonstration purposes.
    return {
        totalCo2Reduced: 75000,
        totalEnergyGenerated: 105000,
        totalMoneySaved: 1575000, // 105,000 kWh * 15 PKR/kWh
    }
}

export const getWeatherData = (): WeatherData => {
  const efficiencies: SunlightEfficiency[] = ['High', 'Medium', 'Low'];
  return {
    temperature: parseFloat((28 + (Math.random() * 5)).toFixed(1)),
    windSpeed: parseFloat((5 + (Math.random() * 10)).toFixed(1)),
    humidity: Math.floor(40 + (Math.random() * 20)),
    sunlightEfficiency: efficiencies[Math.floor(Math.random() * efficiencies.length)],
  }
}
