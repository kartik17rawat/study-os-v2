"use client";

import Card from "@/components/common/Card";
import { AnalyticsStats } from "@/types/analytics";

interface Props {
  stats: AnalyticsStats;
}

export default function AnalyticsSummary({
  stats,
}: Props) {
  return (
    <Card title="Summary">
      <div className="space-y-3">
        <p>Study Hours : {stats.totalStudyHours}</p>
        <p>Average Score : {stats.averageScore}%</p>
        <p>Productivity : {stats.productivity}%</p>
      </div>
    </Card>
  );
}