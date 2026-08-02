"use client";

import Card from "@/components/common/Card";
import { AnalyticsStats as Stats } from "@/types/analytics";

interface Props {
  stats: Stats;
}

export default function AnalyticsStats({
  stats,
}: Props) {
  return (
    <div className="grid md:grid-cols-4 gap-4">

      <Card title="Study Hours">
        <h2 className="text-3xl font-bold">
          {stats.totalStudyHours}
        </h2>
      </Card>

      <Card title="Tasks">
        <h2 className="text-3xl font-bold">
          {stats.tasksCompleted}
        </h2>
      </Card>

      <Card title="Tests">
        <h2 className="text-3xl font-bold">
          {stats.testsCompleted}
        </h2>
      </Card>

      <Card title="Productivity">
        <h2 className="text-3xl font-bold">
          {stats.productivity}%
        </h2>
      </Card>

    </div>
  );
}