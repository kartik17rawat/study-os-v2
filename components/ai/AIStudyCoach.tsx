"use client";

import { useAnalytics } from "@/hooks/useAnalytics";

export default function AIStudyCoach() {
  const analytics = useAnalytics();

  const weakSubject =
    analytics.physics <= analytics.chemistry &&
    analytics.physics <= analytics.maths
      ? "Physics"
      : analytics.chemistry <= analytics.maths
        ? "Chemistry"
        : "Maths";

  const estimatedHours = (analytics.studyMinutes / 60).toFixed(1);

  function getAdvice() {
    if (analytics.pendingTasks === 0) {
      return "🎉 Amazing! You have completed all pending tasks.";
    }

    if (analytics.highPriority > 0) {
      return `🔥 Complete your ${analytics.highPriority} high-priority task(s) first.`;
    }

    if (analytics.completion < 40) {
      return "📚 Start with small tasks to build momentum.";
    }

    if (analytics.completion < 80) {
      return "💪 You're making good progress. Keep going.";
    }

    return "🚀 You're almost done. Finish the remaining tasks.";
  }

  return (
    <div className="rounded-3xl bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-xl p-6">
      <h2 className="text-3xl font-bold">🤖 AI Study Coach</h2>

      <p className="mt-2 text-blue-100">
        Personalized recommendations based on today's tasks.
      </p>

      <div className="grid md:grid-cols-2 gap-5 mt-6">
        <div className="bg-white/10 rounded-2xl p-4">
          <h3 className="font-semibold">📌 Weak Subject</h3>

          <p className="text-2xl mt-2">{weakSubject}</p>
        </div>

        <div className="bg-white/10 rounded-2xl p-4">
          <h3 className="font-semibold">⏱ Estimated Study</h3>

          <p className="text-2xl mt-2">{estimatedHours} hours</p>
        </div>

        <div className="bg-white/10 rounded-2xl p-4">
          <h3 className="font-semibold">📊 Completion</h3>

          <p className="text-2xl mt-2">{analytics.completion}%</p>
        </div>

        <div className="bg-white/10 rounded-2xl p-4">
          <h3 className="font-semibold">📝 Pending Tasks</h3>

          <p className="text-2xl mt-2">{analytics.pendingTasks}</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-white/10 p-5">
        <h3 className="font-semibold text-lg">💡 AI Recommendation</h3>

        <p className="mt-3">{getAdvice()}</p>
      </div>
    </div>
  );
}
