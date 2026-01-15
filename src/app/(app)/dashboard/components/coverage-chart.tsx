"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const chartData = [
  { year: "2010", coverage: 41, uncovered: 59 },
  { year: "2022", coverage: 51, uncovered: 49 },
]

const chartConfig = {
  coverage: {
    label: "Covered",
    color: "hsl(var(--chart-1))",
  },
  uncovered: {
    label: "Uncovered",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function CoverageChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Global Social Protection Coverage (Low/Mid Income)</CardTitle>
        <CardDescription>Population covered from 2010 to 2022</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis unit="%" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                content={<ChartTooltipContent />}
                cursor={{ fill: "hsl(var(--muted))", radius: 4 }}
              />
              <Legend />
              <Bar dataKey="coverage" name="Covered" fill="var(--color-coverage)" stackId="a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="uncovered" name="Uncovered" fill="var(--color-uncovered)" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
