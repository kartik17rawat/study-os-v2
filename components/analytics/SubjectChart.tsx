"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface Props {
  subjectStats: {
    Physics: number;
    Chemistry: number;
    Maths: number;
  };
}

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
];

export default function SubjectChart({
  subjectStats,
}: Props) {
  const data = [
    {
      name: "Physics",
      value: subjectStats.Physics,
    },
    {
      name: "Chemistry",
      value: subjectStats.Chemistry,
    },
    {
      name: "Maths",
      value: subjectStats.Maths,
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-6">
        📚 Subject Progress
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
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[
                      index %
                        COLORS.length
                    ]
                  }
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