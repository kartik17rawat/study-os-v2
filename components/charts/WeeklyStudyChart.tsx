"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface WeeklyStudyChartProps {
  data: {
    day: string;
    hours: number;
  }[];
}

export default function WeeklyStudyChart({
  data,
}: WeeklyStudyChartProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6">

      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          📊 Weekly Study Hours
        </h2>

        <p className="text-gray-500 mt-1">
          Your study time over the last 7 days
        </p>
      </div>

      <div className="h-80">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="day" />

            <YAxis
              label={{
                value: "Hours",
                angle: -90,
                position: "insideLeft",
              }}
            />

            <Tooltip />

            <Bar
              dataKey="hours"
              radius={[10, 10, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}