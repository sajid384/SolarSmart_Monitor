"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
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
} satisfies ChartConfig

export function GenerationTrendChart({ timeRange }: { timeRange: 'daily' | 'weekly' }) {
  const chartData = timeRange === 'daily' ? getDailyData() : getWeeklyData();
  
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => timeRange === 'daily' ? value.slice(0, 5) : value}
        />
        <YAxis
           unit="kWh"
           tickLine={false}
           axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="generated" fill="var(--color-generated)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
