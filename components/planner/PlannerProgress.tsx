"use client";

import Card from "@/components/common/Card";

interface Props {
  completed: number;
  total: number;
}

export default function PlannerProgress({
  completed,
  total,
}: Props) {

  const percentage =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  return (
    <Card title="Planner Progress">

      <div className="space-y-5">

        <div className="w-full bg-gray-200 rounded-full h-4">

          <div
            className="bg-blue-600 h-4 rounded-full"
            style={{
              width: `${percentage}%`,
            }}
          />

        </div>

        <h2 className="text-4xl font-bold">

          {percentage}%

        </h2>

        <p className="text-gray-500">

          {completed} / {total} Tasks Completed

        </p>

      </div>

    </Card>
  );
}