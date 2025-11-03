import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GenerationTrendChart } from "@/components/analytics/generation-trend-chart";
import { UsageComparisonChart } from "@/components/analytics/usage-comparison-chart";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Analytics</h1>
      <Tabs defaultValue="weekly" className="space-y-4">
        <TabsList>
          <TabsTrigger value="daily">Daily</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
        </TabsList>
        <TabsContent value="daily" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Today's Energy Generation</CardTitle>
                <CardDescription>
                  A view of generated power over the last 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <GenerationTrendChart timeRange="daily" />
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Generated vs. Consumed</CardTitle>
                 <CardDescription>
                  A comparison for today.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <UsageComparisonChart timeRange="daily" />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="weekly" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>This Week's Energy Generation</CardTitle>
                <CardDescription>
                  A view of generated power over the last 7 days.
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <GenerationTrendChart timeRange="weekly" />
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Generated vs. Consumed</CardTitle>
                <CardDescription>
                  A comparison for this week.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <UsageComparisonChart timeRange="weekly" />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
