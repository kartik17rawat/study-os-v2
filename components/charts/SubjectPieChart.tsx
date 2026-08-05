"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

interface Props {
  physics: number;
  chemistry: number;
  maths: number;
}

const COLORS = ["#2563eb", "#16a34a", "#dc2626"];

export default function SubjectPieChart({ physics, chemistry, maths }: Props) {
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

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-5">🥧 Subject Distribution</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
