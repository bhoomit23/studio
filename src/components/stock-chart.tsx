"use client"

import type { HistoricalStockData } from '@/types';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip as RechartsTooltip } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { format } from "date-fns";

interface StockChartProps {
  symbol: string;
  data: HistoricalStockData[];
  className?: string;
}

const chartConfig = {
  price: {
    label: "Price (USD)",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export function StockChart({ symbol, data, className }: StockChartProps) {

  // Ensure data is sorted by date if needed, although the service should provide sorted data.
  const sortedData = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const formattedData = sortedData.map(item => ({
      date: format(new Date(item.date), "MMM dd"), // Format date for display
      price: item.price,
  }));


  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{symbol} - Price History</CardTitle>
        <CardDescription>Historical stock price over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart
            accessibilityLayer
            data={formattedData}
            margin={{
              left: 12,
              right: 12,
              top: 12,
              bottom: 12,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value} // Display formatted date
            />
             <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={['auto', 'auto']} // Adjust domain automatically
              tickFormatter={(value) => `$${value.toFixed(2)}`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" labelKey="date" nameKey="price"/>}
            />
            <Area
              dataKey="price"
              type="natural"
              fill="var(--color-price)"
              fillOpacity={0.4}
              stroke="var(--color-price)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
