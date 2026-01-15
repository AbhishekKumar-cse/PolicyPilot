"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { year: "2010", coverage: 41, uncovered: 59 },
  { year: "2022", coverage: 51, uncovered: 49 },
]

export function CoverageChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Global Social Protection Coverage (Low/Mid Income)</CardTitle>
        <CardDescription>Population covered from 2010 to 2022</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis unit="%" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              content={<ChartTooltipContent />}
              cursor={{ fill: "hsl(var(--muted))", radius: 4 }}
            />
            <Legend />
            <Bar dataKey="coverage" name="Covered" fill="hsl(var(--chart-1))" stackId="a" radius={[4, 4, 0, 0]} />
            <Bar dataKey="uncovered" name="Uncovered" fill="hsl(var(--chart-2))" stackId="a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
