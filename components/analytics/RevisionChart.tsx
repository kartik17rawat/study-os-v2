"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { Revision } from "@/types/revision";

interface Props {
  revisions: Revision[];
}

export default function RevisionChart({
  revisions,
}: Props) {
  const data = revisions
    .slice()
    .sort(
      (a, b) =>
        new Date(a.revisionDate).getTime() -
        new Date(b.revisionDate).getTime()
    )
    .map((revision) => ({
      name: revision.chapter || revision.title,
      duration: revision.duration,
    }));

  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-6">
        📖 Revision Duration
      </h2>

      <div className="h-80">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="duration"
              fill="#8B5CF6"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}