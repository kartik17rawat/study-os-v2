"use client";

import AnalyticsCards from "./AnalyticsCards";
import StudyHoursChart from "./StudyHoursChart";
import SubjectChart from "./SubjectChart";
import TestPerformanceChart from "./TestPerformanceChart";
import RevisionChart from "./RevisionChart";
import HeatMap from "./HeatMap";
import WeakTopics from "./WeakTopics";

import { useAnalyticsDashboard } from "@/hooks/useAnalyticsDashboard";

export default function AnalyticsDashboard() {
  const {
    analytics,
    loading,
    tests,
    revisions,
  } = useAnalyticsDashboard();

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center">
        <h2 className="text-2xl font-bold">
          Loading Analytics...
        </h2>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <AnalyticsCards
        analytics={analytics}
      />

      <div className="grid lg:grid-cols-2 gap-8">

        <StudyHoursChart
          weeklyStudyHours={
            analytics.weeklyStudyHours
          }
        />

        <SubjectChart
          subjectStats={
            analytics.subjectStats
          }
        />

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        <TestPerformanceChart
          tests={tests}
        />

        <RevisionChart
          revisions={revisions}
        />

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        <HeatMap
          weeklyStudyHours={
            analytics.weeklyStudyHours
          }
        />

        <WeakTopics
          weakTopics={
            analytics.weakTopics
          }
        />

      </div>

    </div>
  );
}
