"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface Props {
  weeklyStudyHours: number[];
}

export default function StudyHoursChart({
  weeklyStudyHours,
}: Props) {
  const days = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];

  const data = days.map((day, index) => ({
    day,
    hours: weeklyStudyHours[index] ?? 0,
  }));

  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-6">
        📈 Weekly Study Hours
      </h2>

      <div className="h-80">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="day" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="hours"
              stroke="#2563eb"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}