"use client";

import { DashboardAnalytics } from "@/utils/analyticsDashboard";

interface AnalyticsCardsProps {
  analytics: DashboardAnalytics;
}

export default function AnalyticsCards({
  analytics,
}: AnalyticsCardsProps) {
  const cards = [
    {
      title: "Tasks",
      value: analytics.totalTasks,
      color: "text-blue-600",
      bg: "bg-blue-50",
      icon: "📚",
    },
    {
      title: "Completed",
      value: analytics.completedTasks,
      color: "text-green-600",
      bg: "bg-green-50",
      icon: "✅",
    },
    {
      title: "Tests",
      value: analytics.totalTests,
      color: "text-purple-600",
      bg: "bg-purple-50",
      icon: "📝",
    },
    {
      title: "Revisions",
      value: analytics.totalRevisions,
      color: "text-orange-600",
      bg: "bg-orange-50",
      icon: "🔁",
    },
    {
      title: "Completion",
      value: `${analytics.completionRate}%`,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      icon: "🎯",
    },
    {
      title: "Avg Test Score",
      value: `${analytics.averageTestScore}%`,
      color: "text-pink-600",
      bg: "bg-pink-50",
      icon: "📈",
    },
    {
      title: "Study Minutes",
      value: analytics.studyMinutes,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
      icon: "⏱️",
    },
    {
      title: "Pending Tasks",
      value: analytics.pendingTasks,
      color: "text-red-600",
      bg: "bg-red-50",
      icon: "📌",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${card.bg} rounded-xl shadow border p-5`}
        >
          <div className="flex justify-between items-center">
            <span className="text-3xl">
              {card.icon}
            </span>

            <span
              className={`text-3xl font-bold ${card.color}`}
            >
              {card.value}
            </span>
          </div>

          <p className="mt-4 text-gray-600 font-medium">
            {card.title}
          </p>
        </div>
      ))}
    </div>
  );
}