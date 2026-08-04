"use client";

import { useMemo } from "react";

import { useTasks } from "@/hooks/useTasks";
import { useTests } from "@/hooks/useTests";
import { useRevisions } from "@/hooks/useRevisions";

import { buildAnalytics } from "@/utils/analyticsDashboard";

export function useAnalyticsDashboard() {
  const {
    tasks,
    loading: tasksLoading,
  } = useTasks();

  const {
    tests,
    loading: testsLoading,
  } = useTests();

  const {
    revisions,
    loading: revisionsLoading,
  } = useRevisions();

  const analytics = useMemo(() => {
    return buildAnalytics(
      tasks,
      tests,
      revisions
    );
  }, [
    tasks,
    tests,
    revisions,
  ]);

  return {
    analytics,

    loading:
      tasksLoading ||
      testsLoading ||
      revisionsLoading,

    tasks,
    tests,
    revisions,
  };
}
