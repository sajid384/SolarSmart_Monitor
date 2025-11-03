'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DollarSign, Leaf, Zap, TreePine } from "lucide-react";
import { getTotalImpactData } from "@/lib/mock-data";

export default function BenefitsPage() {
    const impactData = getTotalImpactData();
    const treesSaved = Math.floor(impactData.totalCo2Reduced / 4);

    const benefits = [
        {
            title: "Total CO₂ Reduced",
            value: `${impactData.totalCo2Reduced.toLocaleString()} kg`,
            description: "Equivalent to the emissions from a car driving 300,000 km.",
            icon: Zap,
            color: "text-red-500"
        },
        {
            title: "Trees Saved",
            value: treesSaved.toLocaleString(),
            description: "Based on 1 tree absorbing approx. 4kg of CO₂ per year.",
            icon: TreePine,
            color: "text-green-500"
        },
        {
            title: "Total Energy Generated",
            value: `${impactData.totalEnergyGenerated.toLocaleString()} kWh`,
            description: "Enough to power 100 homes for a year.",
            icon: Leaf,
            color: "text-yellow-500"
        },
        {
            title: "Total Money Saved",
            value: `PKR ${impactData.totalMoneySaved.toLocaleString()}`,
            description: "Cumulative savings from solar energy.",
            icon: DollarSign,
            color: "text-blue-500"
        }
    ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Smart Benefits Summary</h1>
       <p className="text-muted-foreground">
        An overview of the positive environmental and economic impact of our solar initiatives.
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {benefits.map((benefit, index) => (
            <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{benefit.title}</CardTitle>
                    <benefit.icon className={`h-5 w-5 text-muted-foreground ${benefit.color}`} />
                </CardHeader>
                <CardContent>
                    <div className="text-4xl font-bold">{benefit.value}</div>
                    <p className="text-xs text-muted-foreground mt-2">{benefit.description}</p>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
