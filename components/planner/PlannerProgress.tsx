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
    total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <Card className="w-full rounded-3xl shadow-lg">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">
            📈 Planner Progress
          </h2>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
            {percentage}%
          </span>
        </div>

        <div className="h-4 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              {percentage}%
            </h2>

            <p className="text-gray-500">
              Overall Completion
            </p>
          </div>

          <div className="rounded-2xl bg-gray-100 px-5 py-3 text-center">
            <p className="text-sm text-gray-500">
              Tasks Finished
            </p>

            <p className="text-2xl font-bold">
              {completed} / {total}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
