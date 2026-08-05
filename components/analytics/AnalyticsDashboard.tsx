"use client";

import WeeklyChart from "./WeeklyChart";
import SubjectChart from "./SubjectChart";
import StudyHeatmap from "./StudyHeatmap";
import AnalyticsStats from "./AnalyticsStats";

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">
        <h1 className="text-4xl font-bold">📊 Study Analytics</h1>

        <p className="mt-2 text-blue-100">
          Track your study performance and improve your preparation every day.
        </p>
      </div>

      {/* Charts */}

      <div className="grid gap-6 xl:grid-cols-2">
        <WeeklyChart />

        <SubjectChart />
      </div>

      {/* Heatmap */}

      <StudyHeatmap />

      {/* Statistics */}

      <AnalyticsStats />
    </div>
  );
}
