"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface ProductivityChartProps {
  data: {
    day: string;
    productivity: number;
  }[];
}

export default function ProductivityChart({
  data,
}: ProductivityChartProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          📈 Productivity Trend
        </h2>

        <p className="text-gray-500 mt-1">
          Daily productivity for the past week
        </p>

      </div>

      <div className="h-80">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="day" />

            <YAxis
              domain={[0, 100]}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="productivity"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 8 }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}