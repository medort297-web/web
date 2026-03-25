import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const fallbackData = [
  { date: "01/17", value: 3 },
  { date: "01/19", value: 5 },
  { date: "01/21", value: 4 },
  { date: "01/24", value: 6 },
  { date: "01/26", value: 5 },
  { date: "01/28", value: 7 },
  { date: "01/31", value: 6 },
  { date: "02/02", value: 8 },
  { date: "02/04", value: 7 },
  { date: "02/07", value: 9 },
];

interface PerformanceChartProps {
  data?: Array<{
    date: string;
    value: number;
  }>;
}

function PerformanceTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-border/50 bg-card/95 backdrop-blur px-3 py-2 shadow-elevated">
      <div className="text-xs font-bold text-primary mb-2">{label}</div>
      <div className="flex items-center gap-2 text-xs">
        <span className="h-2 w-2 rounded-full bg-primary" />
        <span className="text-muted-foreground">القيمة</span>
        <span className="font-semibold text-foreground tabular-nums">
          {payload[0].value}
        </span>
      </div>
    </div>
  );
}

export default function PerformanceChart({
  data = fallbackData,
}: PerformanceChartProps) {
  return (
    <div className="h-72 w-full overflow-hidden" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 6, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient
              id="performanceGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="hsl(162, 55%, 32%)"
                stopOpacity={0.3}
              />
              <stop
                offset="95%"
                stopColor="hsl(162, 55%, 32%)"
                stopOpacity={0.02}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(45, 15%, 88%)"
            vertical={false}
          />

          <XAxis
            dataKey="date"
            padding={{ left: 0, right: 0 }}
            tickMargin={10}
            tick={{ fontSize: 11, fill: "hsl(210, 10%, 45%)" }}
            axisLine={{ stroke: "hsl(45, 15%, 88%)" }}
            tickLine={false}
            interval="preserveStartEnd"
          />

          <YAxis
            width={28}
            tickMargin={8}
            tick={{ fontSize: 11, fill: "hsl(210, 10%, 45%)" }}
            axisLine={false}
            tickLine={false}
            domain={[0, 10]}
          />

          <Tooltip
            content={<PerformanceTooltip />}
            cursor={{ stroke: "hsl(162 55% 32% / .35)", strokeWidth: 1 }}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="hsl(162, 55%, 32%)"
            strokeWidth={2.5}
            fill="url(#performanceGradient)"
            dot={{ r: 3, fill: "hsl(162, 55%, 32%)", strokeWidth: 0 }}
            activeDot={{
              r: 5,
              fill: "hsl(162, 55%, 32%)",
              stroke: "hsl(0, 0%, 100%)",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
