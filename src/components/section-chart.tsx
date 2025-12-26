import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { TrendingDown, TrendingUp } from "lucide-react";
import React from "react";
import { Section } from "./section";
import { useRetirementState } from "./url-state";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { calculateFullRetirementPlan } from "@/lib/calculator";
import { formatRupiah } from "@/lib/utils";

// Change it to your needs
const animationConfig = {
  glowWidth: 300,
};

const chartConfig = {
  total_saving: {
    label: "Saving: ",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export default function SectionChart() {
  const [xAxis, setXAxis] = React.useState<number | null>(null);
  const [
    {
      current_age,
      retire_age,
      inflation_rate,
      return_rate,
      growth_rate,
      monthly_expense,
      current_balance,
    },
  ] = useRetirementState();

  const calculate = calculateFullRetirementPlan({
    current_age,
    retire_age,
    inflation_rate: inflation_rate / 100,
    return_rate: return_rate / 100,
    growth_rate: growth_rate / 100,
    monthly_expense,
    current_balance: current_balance,
    withdrawal_rate: 4 / 100, // 4% Rule
  });

  const chartData = calculate.schedules.map((schedule) => ({
    year: `${schedule.year}`,
    total_saving: schedule.balanceEndYear,
  }));

  return (
    <Section title="Visualization Chart">
      <Card className="w-full ring-0 shadow-none">
        <CardHeader>
          <CardTitle>Visualization of total saving per Year</CardTitle>
          <CardDescription>
            <Tooltip>
              <TooltipTrigger>
                <Badge
                  variant="outline"
                  className="text-red-500 bg-red-500/10 border-none ml-2"
                >
                  <TrendingDown className="h-4 w-4" />
                  <span>{inflation_rate}%</span>
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Inflation (%)</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger>
                <Badge
                  variant="outline"
                  className="text-green-500 bg-green-500/10 border-none ml-2"
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>{return_rate}%</span>
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Return (%)</p>
              </TooltipContent>
            </Tooltip>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <AreaChart
              accessibilityLayer
              data={chartData}
              onMouseMove={(e) => setXAxis(e.chartX as number)}
              onMouseLeave={() => setXAxis(null)}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="year"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 2)}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(val) => `Year: ${val}`}
                  />
                }
                formatter={(val) => `Saving: ${formatRupiah(Number(val))}`}
              />
              <defs>
                <linearGradient
                  id="animated-highlighted-mask-grad"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="white" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
                <linearGradient
                  id="animated-highlighted-grad-total_saving"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="var(--color-total_saving)"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-total_saving)"
                    stopOpacity={0}
                  />
                </linearGradient>
                {xAxis && (
                  <mask id="animated-highlighted-mask">
                    <rect
                      x={xAxis - animationConfig.glowWidth / 2}
                      y={0}
                      width={animationConfig.glowWidth}
                      height="100%"
                      fill="url(#animated-highlighted-mask-grad)"
                    />
                  </mask>
                )}
              </defs>
              <Area
                dataKey="total_saving"
                type="natural"
                fill={"url(#animated-highlighted-grad-total_saving)"}
                fillOpacity={0.4}
                stroke="var(--color-total_saving)"
                stackId="a"
                strokeWidth={0.8}
                mask="url(#animated-highlighted-mask)"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </Section>
  );
}
