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

import { Test } from "@/types/test";

interface Props {
  tests: Test[];
}

export default function TestPerformanceChart({
  tests,
}: Props) {
  const data = tests
    .slice()
    .sort(
      (a, b) =>
        new Date(a.testDate).getTime() -
        new Date(b.testDate).getTime()
    )
    .map((test) => ({
      name: test.title,
      score: Math.round(
        (test.obtainedMarks /
          test.totalMarks) *
          100
      ),
    }));

  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-6">
        🧪 Test Performance
      </h2>

      <div className="h-80">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis
              domain={[0, 100]}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="score"
              stroke="#10B981"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}