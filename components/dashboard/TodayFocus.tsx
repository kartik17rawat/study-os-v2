"use client";

import Card from "@/components/common/Card";

interface Props {
  totalTasks: number;
  completedTasks: number;
  studyMinutes: number;
}

export default function TodayFocus({
  totalTasks,
  completedTasks,
  studyMinutes,
}: Props) {
  const progress =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks / totalTasks) * 100
        );

  function getMessage() {
    if (progress === 100)
      return "🎉 Excellent! All today's tasks are complete.";

    if (progress >= 75)
      return "🔥 Great work! You're almost done.";

    if (progress >= 50)
      return "💪 Keep going! You're making good progress.";

    if (progress >= 25)
      return "📚 Nice start. Stay focused.";

    return "🚀 Start studying and build today's momentum.";
  }

  return (
    <Card
      title="Today's Focus"
      subtitle="Your live study progress"
    >
      <div className="grid md:grid-cols-3 gap-6">

        <div className="text-center p-4 rounded-xl bg-blue-50">

          <h3 className="text-gray-500">
            Completed Tasks
          </h3>

          <p className="text-4xl font-bold text-blue-600 mt-2">
            {completedTasks}
            <span className="text-lg text-gray-500">
              /{totalTasks}
            </span>
          </p>

        </div>

        <div className="text-center p-4 rounded-xl bg-green-50">

          <h3 className="text-gray-500">
            Study Time
          </h3>

          <p className="text-4xl font-bold text-green-600 mt-2">
            {studyMinutes}
          </p>

          <p className="text-sm text-gray-500">
            minutes today
          </p>

        </div>

        <div className="text-center p-4 rounded-xl bg-purple-50">

          <h3 className="text-gray-500">
            Progress
          </h3>

          <p className="text-4xl font-bold text-purple-600 mt-2">
            {progress}%
          </p>

        </div>

      </div>

      <div className="mt-6 rounded-xl border bg-gray-50 p-4">

        <p className="text-center font-medium text-gray-700">
          {getMessage()}
        </p>

      </div>
    </Card>
  );
}