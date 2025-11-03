import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { TreePine, Home, Leaf } from "lucide-react";
import { getTotalImpactData } from "@/lib/mock-data";

const ImpactCard = ({ title, value, description, icon: Icon, colorClass }: { title: string, value: string | number, description: string, icon: React.ElementType, colorClass: string }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-5 w-5 text-muted-foreground ${colorClass}`} />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
);

export default function ImpactPage() {
    const { totalCo2Reduced, totalEnergyGenerated } = getTotalImpactData();

    // Calculations
    // 1 tree = 21 kg CO₂ per year. Assuming data is for a year for simplicity.
    const treesSaved = Math.round(totalCo2Reduced / 21);
    // 3kWh = 1 home per day. Assuming data is for a year (365 days).
    const homesPowered = Math.round(totalEnergyGenerated / (3 * 365));

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
                    <Leaf className="h-8 w-8 text-primary" />
                    Sustainability Impact
                </h1>
                <p className="text-muted-foreground">
                    Our collective efforts are making a real difference. Here's a look at our environmental contribution.
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                <ImpactCard 
                    title="Equivalent Trees Saved"
                    value={treesSaved.toLocaleString()}
                    description={`Based on a total reduction of ${totalCo2Reduced.toLocaleString()} kg of CO₂.`}
                    icon={TreePine}
                    colorClass="text-green-600"
                />
                <ImpactCard
                    title="Equivalent Homes Powered"
                    value={homesPowered.toLocaleString()}
                    description={`Based on a total generation of ${totalEnergyGenerated.toLocaleString()} kWh for one year.`}
                    icon={Home}
                    colorClass="text-yellow-600"
                />
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>How We Calculate This</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>
                        <strong>Trees Saved:</strong> We estimate that one mature tree absorbs approximately 21 kilograms of CO₂ per year. By dividing our total CO₂ reduction by this value, we can approximate the number of trees with an equivalent carbon-sequestering impact.
                    </p>
                    <p>
                        <strong>Homes Powered:</strong> The average home consumes about 3 kWh of electricity per day. We calculate the total energy generated over a year and divide it by the annual consumption of one home to estimate how many households we could power.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
