"use client";

interface Props {
  completed: number;
  total: number;
}

export default function ProgressBar({ completed, total }: Props) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  const remaining = total - completed;

  function getColor() {
    if (percent >= 80) return "from-green-500 to-emerald-600";

    if (percent >= 50) return "from-blue-500 to-indigo-600";

    if (percent >= 25) return "from-yellow-400 to-orange-500";

    return "from-red-500 to-red-600";
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            📈 Daily Progress
          </h2>

          <p className="text-gray-500 mt-1">Track today's study performance</p>
        </div>

        <div className="text-right">
          <h3 className="text-5xl font-extrabold text-blue-600">{percent}%</h3>

          <p className="text-gray-500">Completed</p>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Progress</span>

          <span>
            {completed}/{total} Tasks
          </span>
        </div>

        <div className="h-5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${getColor()} transition-all duration-700`}
            style={{
              width: `${percent}%`,
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 mt-8">
        <div className="rounded-2xl bg-blue-50 p-5 text-center">
          <div className="text-3xl">📚</div>

          <p className="text-3xl font-bold text-blue-700 mt-2">{total}</p>

          <p className="text-sm text-gray-500">Total Tasks</p>
        </div>

        <div className="rounded-2xl bg-green-50 p-5 text-center">
          <div className="text-3xl">✅</div>

          <p className="text-3xl font-bold text-green-700 mt-2">{completed}</p>

          <p className="text-sm text-gray-500">Completed</p>
        </div>

        <div className="rounded-2xl bg-orange-50 p-5 text-center">
          <div className="text-3xl">⏳</div>

          <p className="text-3xl font-bold text-orange-700 mt-2">{remaining}</p>

          <p className="text-sm text-gray-500">Remaining</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">
        <h3 className="font-bold text-lg">🎯 Daily Goal</h3>

        <p className="mt-2 text-blue-100">
          {percent === 100
            ? "Outstanding! You've completed all your tasks today."
            : `${remaining} task${
                remaining === 1 ? "" : "s"
              } remaining. Keep pushing forward!`}
        </p>
      </div>
    </div>
  );
}
