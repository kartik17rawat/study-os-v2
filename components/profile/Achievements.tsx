"use client";

import Card from "@/components/common/Card";

export default function Achievements() {
  const achievements = [
    "🔥 15 Day Study Streak",
    "📚 1200+ Tasks Completed",
    "⏰ 420 Study Hours",
    "🎯 88% Productivity",
  ];

  return (
    <Card title="Achievements">

      <div className="space-y-3">

        {achievements.map((item) => (
          <div
            key={item}
            className="rounded-lg bg-green-50 border border-green-200 p-3"
          >
            {item}
          </div>
        ))}

      </div>

    </Card>
  );
}