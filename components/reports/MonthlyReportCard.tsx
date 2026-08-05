"use client";

import Card from "@/components/common/Card";

export default function MonthlyReportCard() {
  return (
    <Card title="Monthly Report">
      <div className="space-y-2">
        <p>📅 Current Month</p>
        <p>⏱ Study Hours: 168</p>
        <p>✅ Tasks Completed: 210</p>
        <p>🏆 Productivity: 89%</p>
      </div>
    </Card>
  );
}
