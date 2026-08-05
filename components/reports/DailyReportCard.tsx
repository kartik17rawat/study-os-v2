"use client";

import Card from "@/components/common/Card";

export default function DailyReportCard() {
  return (
    <Card title="Daily Report">
      <div className="space-y-2">
        <p>📅 Date: Today</p>
        <p>✅ Tasks Completed: 8 / 10</p>
        <p>⏱ Study Time: 6 Hours</p>
        <p>🎯 Productivity: 80%</p>
      </div>
    </Card>
  );
}
