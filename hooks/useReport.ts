"use client";

import { useMemo } from "react";

import { useAnalytics } from "@/hooks/useAnalytics";

import { ReportData } from "@/lib/reportGenerator";

export function useReport() {
  const analytics = useAnalytics();

  return useMemo<ReportData>(() => {
    const studyHours = Number((analytics.studyMinutes / 60).toFixed(1));

    return {
      studentName: "Study OS User",

      date: new Date().toLocaleDateString(),

      totalTasks: analytics.totalTasks,

      completedTasks: analytics.completedTasks,

      pendingTasks: analytics.pendingTasks,

      studyHours,

      completion: analytics.completion,

      physics: analytics.physics,

      chemistry: analytics.chemistry,

      maths: analytics.maths,

      aiSummary:
        analytics.pendingTasks === 0
          ? "Excellent work! All tasks are completed."
          : analytics.highPriority > 0
            ? `Complete ${analytics.highPriority} high-priority task(s) first.`
            : "Keep studying consistently to improve your progress.",
    };
  }, [analytics]);
}
