"use client";

interface GoalCardProps {
  completed: number;
  target: number;
}

export default function GoalCard({
  completed,
  target,
}: GoalCardProps) {
  const percentage =
    target === 0
      ? 0
      : Math.round(
          (completed / target) * 100
        );

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-xl font-bold mb-4">
        🎯 Daily Goal
      </h2>

      <div className="w-full h-4 rounded-full bg-gray-200">

        <div
          className="h-4 rounded-full bg-green-500"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

      <div className="mt-4 flex justify-between">

        <span>
          {completed}/{target}
        </span>

        <span>
          {percentage}%
        </span>

      </div>

    </div>
  );
}