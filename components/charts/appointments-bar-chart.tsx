"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { week: "W1", booked: 12, canceled: 2 },
  { week: "W2", booked: 15, canceled: 1 },
  { week: "W3", booked: 18, canceled: 3 },
  { week: "W4", booked: 14, canceled: 2 },
  { week: "W5", booked: 18, canceled: 1 },
  { week: "W6", booked: 20, canceled: 4 },
  { week: "W7", booked: 19, canceled: 2 },
  { week: "W8", booked: 22, canceled: 3 },
];

export function AppointmentsBarChart() {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          Appointments Booked by Week
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={8}>
              <XAxis
                dataKey="week"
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
              />
              <Tooltip cursor={{ fill: "transparent" }} />
              <Legend iconType="circle" />
              <Bar
                dataKey="booked"
                name="Booked"
                fill="#22c55e"
                radius={[4, 4, 0, 0]}
                barSize={12}
              />
              <Bar
                dataKey="canceled"
                name="Canceled"
                fill="#ef4444"
                radius={[4, 4, 0, 0]}
                barSize={12}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
