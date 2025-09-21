import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

interface FraudDataPoint {
  timestamp: string;
  threats: number;
  blocked: number;
  flagged: number;
}

interface FraudDetectionChartProps {
  data: FraudDataPoint[];
  timeframe: "24h" | "7d" | "30d";
}

export function FraudDetectionChart({ data, timeframe }: FraudDetectionChartProps) {
  const formatXAxis = (tickItem: string) => {
    const date = new Date(tickItem);
    if (timeframe === "24h") {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (timeframe === "7d") {
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border rounded-lg shadow-lg p-3">
          <p className="font-medium">{new Date(label).toLocaleString()}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.dataKey === 'threats' && 'Threats Detected: '}
              {entry.dataKey === 'blocked' && 'Blocked: '}
              {entry.dataKey === 'flagged' && 'Flagged: '}
              {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card data-testid="fraud-detection-chart">
      <CardHeader>
        <CardTitle>Fraud Detection Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatXAxis}
              className="text-muted-foreground"
            />
            <YAxis className="text-muted-foreground" />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="threats"
              stackId="1"
              stroke="hsl(var(--chart-4))"
              fill="hsl(var(--chart-4))"
              fillOpacity={0.6}
            />
            <Area
              type="monotone"
              dataKey="blocked"
              stackId="1"
              stroke="hsl(var(--chart-1))"
              fill="hsl(var(--chart-1))"
              fillOpacity={0.8}
            />
            <Area
              type="monotone"
              dataKey="flagged"
              stackId="1"
              stroke="hsl(var(--chart-3))"
              fill="hsl(var(--chart-3))"
              fillOpacity={0.7}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}