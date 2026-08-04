"use client";

import { useMemo } from "react";

import { useTasks } from "@/hooks/useTasks";
import { useTests } from "@/hooks/useTests";
import { useRevisions } from "@/hooks/useRevisions";

import { calculateProductivity } from "@/utils/productivity";

export function useProductivity() {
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

  const productivity = useMemo(() => {
    return calculateProductivity(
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
    productivity,

    loading:
      tasksLoading ||
      testsLoading ||
      revisionsLoading,

    tasks,
    tests,
    revisions,
  };
}