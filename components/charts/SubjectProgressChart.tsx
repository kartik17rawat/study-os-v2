"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

interface SubjectProgressChartProps {
  physics: number;
  chemistry: number;
  maths: number;
}

export default function SubjectProgressChart({
  physics,
  chemistry,
  maths,
}: SubjectProgressChartProps) {
  const data = [
    {
      name: "Physics",
      value: physics,
    },
    {
      name: "Chemistry",
      value: chemistry,
    },
    {
      name: "Maths",
      value: maths,
    },
  ];

  const colors = [
    "#2563EB",
    "#16A34A",
    "#DC2626",
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6">

      <h2 className="text-2xl font-bold mb-6">
        🥧 Subject Progress
      </h2>

      <div className="h-80">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >

              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={colors[index]}
                />
              ))}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}