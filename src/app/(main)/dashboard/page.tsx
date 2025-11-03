'use client';

import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Zap, DollarSign, CloudOff, Sun, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { fetchEnergyAlert } from '@/app/actions';
import type { EnergyGenerationAlertOutput } from '@/ai/flows/intelligent-alerting-module';
import type { SolarData } from '@/lib/mock-data';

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


export default function DashboardPage() {
  const [alert, setAlert] = useState<EnergyGenerationAlertOutput | null>(null);
  const targetGeneration = 100; // kWh, example target
  const firestore = useFirestore();
  
  // Example: Use a hardcoded departmentId for now. This should be dynamic in a real app.
  const departmentId = 'computer-science';

  const solarDataQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'departments', departmentId, 'solarData'),
      orderBy('timestamp', 'desc'),
      limit(1)
    );
  }, [firestore, departmentId]);

  const { data: solarData, isLoading } = useCollection<SolarData>(solarDataQuery);

  const latestData = solarData?.[0];

  useEffect(() => {
    const updateAlert = async () => {
      if (latestData) {
        const alertResult = await fetchEnergyAlert({
          predictedGeneration: latestData.powerGenerated,
          targetGeneration: targetGeneration,
        });
        setAlert(alertResult);
      }
    };

    updateAlert();
    const interval = setInterval(updateAlert, 5000); 

    return () => clearInterval(interval);
  }, [latestData]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            <StatCard title="Power Generated" value={isLoading ? '...' : latestData?.powerGenerated ?? 'N/A'} unit="kWh" icon={Sun} colorClass="text-yellow-500" />
            <StatCard title="Energy Consumed" value={isLoading ? '...' : latestData?.powerConsumed ?? 'N/A'} unit="kWh" icon={Zap} colorClass="text-blue-500" />
            <StatCard title="Money Saved" value={isLoading ? '...' : `PKR ${latestData?.moneySaved ?? 'N/A'}`} unit="This month" icon={DollarSign} colorClass="text-green-500" />
            <StatCard title="CO₂ Reduced" value={isLoading ? '...' : latestData?.co2Reduced ?? 'N/A'} unit="kg this month" icon={CloudOff} colorClass="text-gray-500" />
          </div>
        </div>
        <div className="lg:col-span-2">
          <AlertCard alertData={alert} />
        </div>
      </div>
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
        {/* Placeholder for future charts or components */}
      </div>
    </div>
  );
}
