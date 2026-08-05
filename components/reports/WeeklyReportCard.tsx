"use client";

import Card from "@/components/common/Card";

export default function WeeklyReportCard() {
  return (
    <Card title="Weekly Report">
      <div className="space-y-2">
        <p>📅 This Week</p>
        <p>⏱ Study Hours: 42</p>
        <p>✅ Tasks Completed: 52</p>
        <p>🔥 Productivity: 86%</p>
      </div>
    </Card>
  );
}
