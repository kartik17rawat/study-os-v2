"use client";

import Card from "@/components/common/Card";

interface Props {
  completion: number;
}

export default function PlannerAnalytics({
  completion,
}: Props) {
  return (
    <Card className="w-full rounded-3xl shadow-lg">
      <div className="flex flex-col items-center gap-6 py-4">
        <h2 className="text-2xl font-bold">
          📊 Planner Analytics
        </h2>

        <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-8 border-blue-600 bg-blue-50 sm:h-40 sm:w-40">
          <span className="text-4xl font-bold text-blue-700">
            {completion}%
          </span>
        </div>

        <div className="w-full rounded-2xl bg-gray-100 p-4">
          <div className="mb-2 flex justify-between text-sm">
            <span>Progress</span>
            <span>{completion}%</span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-gray-300">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{
                width: `${completion}%`,
              }}
            />
          </div>
        </div>

        <p className="text-center text-gray-500">
          Overall Planner Completion
        </p>
      </div>
    </Card>
  );
}
