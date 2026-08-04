"use client";

import { useMemo } from "react";

import { useTasks } from "@/hooks/useTasks";
import { useTests } from "@/hooks/useTests";
import { useRevision } from "@/hooks/useRevision";
import { useDashboard } from "@/hooks/useDashboard";

import { generateStudyReport } from "@/utils/reportGenerator";

export function useReports() {
  const { tasks } = useTasks();
  const { tests } = useTests();
  const { revisions } = useRevision();
  const { dashboard } = useDashboard();

  const report = useMemo(() => {
    return generateStudyReport(
      tasks,
      tests,
      revisions,
      dashboard.studyStreak
    );
  }, [
    tasks,
    tests,
    revisions,
    dashboard.studyStreak,
  ]);

  return {
    report,
  };
}