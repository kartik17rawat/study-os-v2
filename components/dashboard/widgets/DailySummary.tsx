"use client";

interface DailySummaryProps {
  todayStudyMinutes: number;
  totalTasks: number;
  completedTasks: number;
  totalTests: number;
  totalRevisions: number;
}

export default function DailySummary({
  todayStudyMinutes,
  totalTasks,
  completedTasks,
  totalTests,
  totalRevisions,
}: DailySummaryProps) {
  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">
            📊 Daily Summary
          </h2>

          <p className="text-gray-500 mt-2">
            Today's overall progress
          </p>

        </div>

        <div className="text-5xl">
          📈
        </div>

      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">

        <div className="rounded-lg bg-blue-50 p-4">

          <p className="text-gray-500">
            Study Time
          </p>

          <h3 className="text-2xl font-bold text-blue-600">
            {todayStudyMinutes} min
          </h3>

        </div>

        <div className="rounded-lg bg-green-50 p-4">

          <p className="text-gray-500">
            Tasks Done
          </p>

          <h3 className="text-2xl font-bold text-green-600">
            {completedTasks}/{totalTasks}
          </h3>

        </div>

        <div className="rounded-lg bg-purple-50 p-4">

          <p className="text-gray-500">
            Tests
          </p>

          <h3 className="text-2xl font-bold text-purple-600">
            {totalTests}
          </h3>

        </div>

        <div className="rounded-lg bg-orange-50 p-4">

          <p className="text-gray-500">
            Revisions
          </p>

          <h3 className="text-2xl font-bold text-orange-600">
            {totalRevisions}
          </h3>

        </div>

      </div>

      <div className="mt-8 rounded-lg bg-gray-50 border p-4">

        <p className="text-center text-gray-700 font-medium">
          Keep your consistency. Small daily progress leads to big JEE results. 🚀
        </p>

      </div>

    </div>
  );
}