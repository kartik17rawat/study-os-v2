"use client";

import Card from "@/components/common/Card";

interface Props {
  completed: number;
  pending: number;
}

export default function PlannerSummary({
  completed,
  pending,
}: Props) {
  const total = completed + pending;

  return (
    <Card className="w-full rounded-3xl shadow-lg">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">
            📋 Planner Summary
          </h2>

          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            {total} Tasks
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-green-50 p-4 text-center">
            <p className="text-sm text-gray-600">
              Completed
            </p>

            <h3 className="mt-2 text-3xl font-bold text-green-600">
              {completed}
            </h3>
          </div>

          <div className="rounded-2xl bg-orange-50 p-4 text-center">
            <p className="text-sm text-gray-600">
              Pending
            </p>

            <h3 className="mt-2 text-3xl font-bold text-orange-500">
              {pending}
            </h3>
          </div>

          <div className="rounded-2xl bg-blue-50 p-4 text-center">
            <p className="text-sm text-gray-600">
              Total
            </p>

            <h3 className="mt-2 text-3xl font-bold text-blue-600">
              {total}
            </h3>
          </div>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <div className="mb-2 flex justify-between text-sm">
            <span>Completion</span>
            <span>
              {total === 0
                ? 0
                : Math.round((completed / total) * 100)}
              %
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-500"
              style={{
                width: `${
                  total === 0
                    ? 0
                    : (completed / total) * 100
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
