"use client";

interface StudyStreakProps {
  streak: number;
}

export default function StudyStreak({
  streak,
}: StudyStreakProps) {
  const message =
    streak >= 30
      ? "🏆 Amazing consistency!"
      : streak >= 14
      ? "🔥 Keep the momentum!"
      : streak >= 7
      ? "💪 Great job!"
      : "🚀 Build your streak!";

  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">
            🔥 Study Streak
          </h2>

          <p className="text-gray-500 mt-2">
            Consecutive study days
          </p>

        </div>

        <div className="text-6xl">
          🔥
        </div>

      </div>

      <div className="mt-8 text-center">

        <h1 className="text-6xl font-bold text-orange-600">
          {streak}
        </h1>

        <p className="text-lg text-gray-600 mt-2">
          {streak === 1 ? "Day" : "Days"}
        </p>

      </div>

      <div className="mt-6 rounded-lg bg-orange-50 border border-orange-200 p-4">

        <p className="text-center font-medium text-orange-700">
          {message}
        </p>

      </div>

    </div>
  );
}