"use client";

import { useAnalytics } from "@/hooks/useAnalytics";

export default function AnalyticsStats() {
  const analytics = useAnalytics();

  return (
    <div className="grid gap-5 md:grid-cols-4">
      <div className="bg-white rounded-3xl shadow-lg p-6">
        <div className="text-4xl">📚</div>
        <h2 className="text-3xl font-bold mt-4">{analytics.totalTasks}</h2>
        <p className="text-gray-500">Total Tasks</p>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-6">
        <div className="text-4xl">✅</div>
        <h2 className="text-3xl font-bold mt-4">{analytics.completedTasks}</h2>
        <p className="text-gray-500">Completed</p>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-6">
        <div className="text-4xl">⏳</div>
        <h2 className="text-3xl font-bold mt-4">{analytics.pendingTasks}</h2>
        <p className="text-gray-500">Pending</p>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-6">
        <div className="text-4xl">⏱</div>
        <h2 className="text-3xl font-bold mt-4">
          {(analytics.studyMinutes / 60).toFixed(1)}h
        </h2>
        <p className="text-gray-500">Estimated Study</p>
      </div>
    </div>
  );
}
