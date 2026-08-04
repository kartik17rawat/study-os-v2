"use client";

interface GoalProgressProps {
  completed: number;
  target: number;
}

export default function GoalProgress({
  completed,
  target,
}: GoalProgressProps) {
  const percentage =
    target === 0
      ? 0
      : Math.min(
          Math.round(
            (completed / target) * 100
          ),
          100
        );

  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-2xl font-bold">
            🎯 Goal Progress
          </h2>

          <p className="text-gray-500 mt-2">
            Daily study target
          </p>

        </div>

        <div className="text-5xl">
          🎯
        </div>

      </div>

      <div className="mt-8">

        <div className="flex justify-between mb-2">

          <span className="font-medium">
            Progress
          </span>

          <span className="font-bold text-blue-600">
            {percentage}%
          </span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-4">

          <div
            className="bg-blue-600 h-4 rounded-full transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />

        </div>

      </div>

      <div className="mt-6 flex justify-between text-gray-600">

        <span>
          Completed
        </span>

        <span className="font-semibold">
          {completed}
        </span>

      </div>

      <div className="mt-2 flex justify-between text-gray-600">

        <span>
          Target
        </span>

        <span className="font-semibold">
          {target}
        </span>

      </div>

      <div className="mt-6 rounded-lg bg-blue-50 border border-blue-200 p-4">

        <p className="text-center text-blue-700 font-medium">

          {percentage >= 100
            ? "🎉 Goal Achieved!"
            : `${target - completed} task${
                target - completed === 1
                  ? ""
                  : "s"
              } remaining`}

        </p>

      </div>

    </div>
  );
}