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
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  function getMessage() {
    if (progress === 100)
      return "🎉 Excellent! You've completed all your tasks today.";

    if (progress >= 75) return "🔥 Amazing! You're almost finished.";

    if (progress >= 50) return "💪 Great progress! Keep the momentum going.";

    if (progress >= 25) return "📚 Good start. Stay focused and consistent.";

    return "🚀 Begin your first task and build today's momentum.";
  }

  const hours = Math.floor(studyMinutes / 60);
  const minutes = studyMinutes % 60;

  return (
    <Card className="overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-2xl p-8">
        <div className="flex flex-col lg:flex-row justify-between gap-8">
          {/* Left */}

          <div className="flex-1">
            <h2 className="text-3xl font-bold">🎯 Today's Focus</h2>

            <p className="text-blue-100 mt-2">
              Stay consistent. Every session takes you closer to your goal.
            </p>

            <div className="mt-8">
              <div className="flex justify-between mb-2">
                <span>Daily Progress</span>

                <span className="font-bold">{progress}%</span>
              </div>

              <div className="h-4 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-white transition-all duration-700"
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </div>
            </div>

            <div className="mt-6 bg-white/15 rounded-xl p-4 backdrop-blur">
              <p className="font-medium">{getMessage()}</p>
            </div>
          </div>

          {/* Right */}

          <div className="grid grid-cols-3 gap-4 lg:w-[420px]">
            <div className="bg-white/15 backdrop-blur rounded-2xl p-5 text-center">
              <div className="text-4xl">📚</div>

              <p className="mt-3 text-3xl font-bold">{completedTasks}</p>

              <p className="text-sm text-blue-100">Completed</p>
            </div>

            <div className="bg-white/15 backdrop-blur rounded-2xl p-5 text-center">
              <div className="text-4xl">📋</div>

              <p className="mt-3 text-3xl font-bold">{totalTasks}</p>

              <p className="text-sm text-blue-100">Total Tasks</p>
            </div>

            <div className="bg-white/15 backdrop-blur rounded-2xl p-5 text-center">
              <div className="text-4xl">⏱</div>

              <p className="mt-3 text-2xl font-bold">
                {hours}h {minutes}m
              </p>

              <p className="text-sm text-blue-100">Study Time</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
