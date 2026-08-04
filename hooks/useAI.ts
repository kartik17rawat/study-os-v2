"use client";

import { useMemo } from "react";

import { useTasks } from "@/hooks/useTasks";
import { useTests } from "@/hooks/useTests";
import { useRevisions } from "@/hooks/useRevisions";

import { generateDailyPlan } from "@/lib/ai/planner";
import { generateRecommendations } from "@/lib/ai/recommendations";
import { generateInsights } from "@/lib/ai/analytics";
import { predictPerformance } from "@/lib/ai/predictor";

export function useAI() {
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

  const dailyPlan = useMemo(() => {
    return generateDailyPlan(
      tasks,
      tests,
      revisions
    );
  }, [tasks, tests, revisions]);

  const recommendations = useMemo(() => {
    return generateRecommendations(
      tasks,
      tests,
      revisions
    );
  }, [tasks, tests, revisions]);

  const insights = useMemo(() => {
    return generateInsights(
      tasks,
      tests,
      revisions
    );
  }, [tasks, tests, revisions]);

  const prediction = useMemo(() => {
    return predictPerformance(
      tasks,
      tests,
      revisions
    );
  }, [tasks, tests, revisions]);

  return {
    dailyPlan,
    recommendations,
    insights,
    prediction,

    tasks,
    tests,
    revisions,

    loading:
      tasksLoading ||
      testsLoading ||
      revisionsLoading,
  };
}