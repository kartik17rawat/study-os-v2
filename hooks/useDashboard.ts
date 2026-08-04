"use client";

import { useMemo } from "react";

import { useTasks } from "@/hooks/useTasks";
import { useTests } from "@/hooks/useTests";
import { useRevisions } from "@/hooks/useRevisions";

import { buildDashboard } from "@/utils/dashboard";

export function useDashboard() {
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

  const dashboard = useMemo(() => {
    return buildDashboard(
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
    dashboard,

    loading:
      tasksLoading ||
      testsLoading ||
      revisionsLoading,

    tasks,
    tests,
    revisions,
  };
}