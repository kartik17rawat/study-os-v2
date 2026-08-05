"use client";

import WeeklyStudyChart from "@/components/charts/WeeklyStudyChart";
import ProductivityChart from "@/components/charts/ProductivityChart";
import SubjectPieChart from "@/components/charts/SubjectPieChart";

import { useAnalytics } from "@/hooks/useAnalytics";
import { useChartData } from "@/hooks/useChartData";

export default function ReportCharts() {
  const analytics = useAnalytics();
  const chartData = useChartData();

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-2">
        <WeeklyStudyChart data={chartData.weeklyHours} />

        <ProductivityChart data={chartData.productivity} />
      </div>

      <SubjectPieChart
        physics={analytics.physics}
        chemistry={analytics.chemistry}
        maths={analytics.maths}
      />
    </div>
  );
}
