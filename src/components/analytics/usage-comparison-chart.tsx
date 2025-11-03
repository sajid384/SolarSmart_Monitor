"use client"

import * as React from "react"
import { Label, Pie, PieChart } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { getDailyData, getWeeklyData } from "@/lib/mock-data"

const chartConfig = {
  generated: {
    label: "Generated",
    color: "hsl(var(--chart-1))",
  },
  consumed: {
    label: "Consumed",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function UsageComparisonChart({ timeRange }: { timeRange: 'daily' | 'weekly' }) {
  const data = timeRange === 'daily' ? getDailyData() : getWeeklyData();
  const totalGenerated = React.useMemo(() => data.reduce((acc, curr) => acc + curr.generated, 0), [data]);
  const totalConsumed = React.useMemo(() => data.reduce((acc, curr) => acc + curr.consumed, 0), [data]);
  const chartData = [
    { type: "generated", value: totalGenerated, fill: "var(--color-generated)" },
    { type: "consumed", value: totalConsumed, fill: "var(--color-consumed)" },
  ];
  const netEnergy = totalGenerated - totalConsumed;

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[300px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="type"
          innerRadius="60%"
          strokeWidth={5}
        >
          <Label
            content={({ viewBox }) => {
              if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                return (
                  <>
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-foreground text-3xl font-bold"
                    >
                      {netEnergy.toFixed(1)}
                    </text>
                     <text
                      x={viewBox.cx}
                      y={(viewBox.cy || 0) + 20}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-muted-foreground"
                    >
                      Net kWh
                    </text>
                  </>

                )
              }
            }}
          />
        </Pie>
      </PieChart>
    </ChartContainer>
  )
}
