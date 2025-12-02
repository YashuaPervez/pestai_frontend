"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

const data = [
  { month: "Jan", total: 220, missed: 25 },
  { month: "Feb", total: 230, missed: 28 },
  { month: "Mar", total: 260, missed: 30 },
  { month: "Apr", total: 250, missed: 28 },
  { month: "May", total: 290, missed: 35 },
  { month: "Jun", total: 300, missed: 40 },
  { month: "Jul", total: 290, missed: 38 },
  { month: "Aug", total: 320, missed: 42 },
  { month: "Sep", total: 340, missed: 40 },
  { month: "Oct", total: 360, missed: 45 },
  { month: "Nov", total: 380, missed: 48 },
  { month: "Dec", total: 400, missed: 50 },
];

export function CallsLineChart() {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          Calls Handled & Missed Over Time
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis
                dataKey="month"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip />
              <Legend iconType="circle" />
              <Line
                type="monotone"
                dataKey="total"
                name="Total Calls"
                stroke="#22c55e"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="missed"
                name="Missed Calls"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
