'use client';

import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useCollection, useMemoFirebase, useFirestore } from '@/firebase';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Zap, DollarSign, CloudOff, Sun, AlertTriangle, CheckCircle2, Thermometer, Wind, BrainCircuit, MessageSquareWarning, Droplet } from 'lucide-react';
import { fetchEnergyAlert, fetchSmartSuggestion } from '@/app/actions';
import type { EnergyGenerationAlertOutput } from '@/ai/flows/intelligent-alerting-module';
import type { SolarData, WeatherData } from '@/lib/types';
import { getWeatherData } from '@/lib/mock-data';

const defaultSolarData: SolarData = {
    powerGenerated: 245.6,
    energyConsumed: 180.3,
    moneySaved: 3250,
    co2Reduced: 95.4,
    timestamp: new Date(),
};


const StatCard = ({ title, value, unit, icon: Icon, colorClass }: { title: string, value: string | number, unit: string, icon: React.ElementType, colorClass: string }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className={`h-5 w-5 text-muted-foreground ${colorClass}`} />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{unit}</p>
    </CardContent>
  </Card>
);

const AlertCard = ({ alertData }: { alertData: EnergyGenerationAlertOutput | null }) => {
  if (!alertData || alertData.alertType === 'none') {
    return (
       <Card className="bg-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">System Status</CardTitle>
           <CheckCircle2 className="h-5 w-5 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Nominal</div>
          <p className="text-xs text-muted-foreground">All systems are operating within normal parameters.</p>
        </CardContent>
      </Card>
    );
  }

  const isRedAlert = alertData.alertType === 'red';

  return (
    <Card className={isRedAlert ? 'bg-destructive/10 border-destructive' : 'bg-green-500/10 border-green-500'}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className={`text-sm font-medium ${isRedAlert ? 'text-destructive-foreground' : 'text-green-700'}`}>
          {isRedAlert ? 'Low Generation Alert' : 'High Generation'}
        </CardTitle>
        {isRedAlert ? <AlertTriangle className="h-5 w-5 text-destructive" /> : <CheckCircle2 className="h-5 w-5 text-green-500" />}
      </CardHeader>
      <CardContent className={isRedAlert ? 'text-destructive-foreground' : 'text-green-700'}>
        <div className="text-lg font-bold">{alertData.alertMessage}</div>
      </CardContent>
    </Card>
  );
}

const WeatherCard = ({ weatherData }: { weatherData: WeatherData | null }) => {
  const efficiencyMap = {
    High: "text-green-500",
    Medium: "text-yellow-500",
    Low: "text-red-500",
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weather & Sunlight Efficiency</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {weatherData ? (
          <>
            <div className="flex items-center justify-between">
              <span className="font-medium">Sunlight Efficiency</span>
              <span className={`font-bold ${efficiencyMap[weatherData.sunlightEfficiency]}`}>{weatherData.sunlightEfficiency}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2"><Thermometer className="h-4 w-4" /> Temperature</span>
                <span>{weatherData.temperature}°C</span>
            </div>
             <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2"><Wind className="h-4 w-4" /> Wind Speed</span>
                <span>{weatherData.windSpeed} km/h</span>
            </div>
            <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2"><Droplet className="h-4 w-4" /> Humidity</span>
                <span>{weatherData.humidity}%</span>
            </div>
          </>
        ) : (
          <p>Loading weather data...</p>
        )}
      </CardContent>
    </Card>
  )
}

const AISuggestionCard = ({ suggestion, isLoading }: { suggestion: string | null, isLoading: boolean }) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2 space-y-0">
        <BrainCircuit className="h-6 w-6 text-primary" />
        <CardTitle>AI Smart Suggestion</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-muted-foreground">Analyzing data...</p>
        ) : suggestion ? (
          <p className="text-sm">{suggestion}</p>
        ) : (
          <p className="text-sm text-muted-foreground flex items-center gap-2"><MessageSquareWarning className="h-4 w-4"/>No suggestions at the moment. System performing optimally.</p>
        )}
      </CardContent>
    </Card>
  )
}


export default function DashboardPage() {
  const [alert, setAlert] = useState<EnergyGenerationAlertOutput | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [suggestionLoading, setSuggestionLoading] = useState(true);
  const targetGeneration = 100; // kWh, example target
  const firestore = useFirestore();

  const departmentId = 'computer-science';

  const solarDataQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'departments', departmentId, 'solarData'),
      orderBy('timestamp', 'desc'),
      limit(1)
    );
  }, [firestore, departmentId]);

  const { data: solarData, isLoading: isSolarDataLoading } = useCollection<SolarData>(solarDataQuery);

  const [displayData, setDisplayData] = useState<SolarData>(defaultSolarData);

  useEffect(() => {
    // Fetch weather data once on component mount
    setWeather(getWeatherData());
  }, []);

  useEffect(() => {
    const liveData = solarData?.[0];
    let dataToUse = liveData ?? defaultSolarData;

     // Simulate live updates
    const interval = setInterval(() => {
        dataToUse = {
            ...dataToUse,
            powerGenerated: parseFloat((dataToUse.powerGenerated + (Math.random() - 0.45) * 2).toFixed(2)),
            energyConsumed: parseFloat((dataToUse.energyConsumed + (Math.random() - 0.4) * 1.5).toFixed(2)),
        }
        setDisplayData(dataToUse);
    }, 10000);


    const updateAlertAndSuggestion = async () => {
        if (!dataToUse || !weather) return;

        setSuggestionLoading(true);

        const alertResult = await fetchEnergyAlert({
            predictedGeneration: dataToUse.powerGenerated,
            targetGeneration: targetGeneration,
        });
        setAlert(alertResult);

        const suggestionResult = await fetchSmartSuggestion({
            currentOutput: dataToUse.powerGenerated,
            efficiency: weather.sunlightEfficiency,
            historicalAverage: 55, // Mock data
        });
        setSuggestion(suggestionResult.suggestion);
        
        setSuggestionLoading(false);
    };

    updateAlertAndSuggestion();
    setDisplayData(dataToUse);

    return () => clearInterval(interval);

  }, [solarData, weather, targetGeneration]);

  const isLoading = isSolarDataLoading && displayData === defaultSolarData;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            <StatCard title="Power Generated" value={isLoading ? '...' : displayData.powerGenerated} unit="kWh" icon={Sun} colorClass="text-yellow-500" />
            <StatCard title="Energy Consumed" value={isLoading ? '...' : displayData.energyConsumed} unit="kWh" icon={Zap} colorClass="text-blue-500" />
            <StatCard title="Money Saved" value={isLoading ? '...' : `PKR ${displayData.moneySaved.toLocaleString()}`} unit="This month" icon={DollarSign} colorClass="text-green-500" />
            <StatCard title="CO₂ Reduced" value={isLoading ? '...' : displayData.co2Reduced.toLocaleString()} unit="kg this month" icon={CloudOff} colorClass="text-gray-500" />
          </div>
        </div>
        <div className="lg:col-span-2 grid grid-rows-2 gap-4">
           <AlertCard alertData={alert} />
           <WeatherCard weatherData={weather} />
        </div>
      </div>
       <div className="grid gap-4 md:grid-cols-1">
        <AISuggestionCard suggestion={suggestion} isLoading={suggestionLoading} />
      </div>
    </div>
  );
}
