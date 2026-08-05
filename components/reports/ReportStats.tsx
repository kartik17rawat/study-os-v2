"use client";

import { useAnalytics } from "@/hooks/useAnalytics";

export default function ReportStats() {
  const analytics = useAnalytics();

  const studyHours = (analytics.studyMinutes / 60).toFixed(1);

  const bestSubject =
    Math.max(analytics.physics, analytics.chemistry, analytics.maths) ===
    analytics.physics
      ? "Physics"
      : Math.max(analytics.physics, analytics.chemistry, analytics.maths) ===
          analytics.chemistry
        ? "Chemistry"
        : "Maths";

  const weakSubject =
    Math.min(analytics.physics, analytics.chemistry, analytics.maths) ===
    analytics.physics
      ? "Physics"
      : Math.min(analytics.physics, analytics.chemistry, analytics.maths) ===
          analytics.chemistry
        ? "Chemistry"
        : "Maths";

  const cards = [
    {
      title: "Study Hours",
      value: `${studyHours} h`,
      icon: "⏱",
    },
    {
      title: "Completion",
      value: `${analytics.completion}%`,
      icon: "📈",
    },
    {
      title: "Best Subject",
      value: bestSubject,
      icon: "🏆",
    },
    {
      title: "Weak Subject",
      value: weakSubject,
      icon: "📚",
    },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div key={card.title} className="rounded-3xl bg-white p-6 shadow-lg">
          <div className="text-4xl">{card.icon}</div>

          <h3 className="mt-4 text-gray-500">{card.title}</h3>

          <p className="mt-2 text-3xl font-bold">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
