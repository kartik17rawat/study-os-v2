"use client";

import Card from "@/components/common/Card";
import { AnalyticsStats } from "@/types/analytics";

interface Props {
  stats: AnalyticsStats;
}

export default function AnalyticsCards({
  stats,
}: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-6">

      <Card title="Average Study">
        <h2 className="text-5xl font-bold">
          {stats.averageStudyHours} hrs
        </h2>
      </Card>

      <Card title="Average Test Score">
        <h2 className="text-5xl font-bold">
          {stats.averageScore}%
        </h2>
      </Card>

    </div>
  );
}