"use client";

import { useMemo } from "react";
import { load } from "@/utils/storage";
import { STORAGE_KEYS } from "@/utils/constants";
import { DashboardStats } from "@/types/dashboard";

export function useDashboard() {
  const planner = load<any[]>(STORAGE_KEYS.planner, []);
  const revision = load<any[]>(STORAGE_KEYS.revision, []);
  const tests = load<any[]>(STORAGE_KEYS.tests, []);
  const chapters = load<any[]>(STORAGE_KEYS.chapters, []);

  const stats = useMemo<DashboardStats>(() => ({
    totalTasks: planner.length,
    completedTasks: planner.filter(t => t.completed).length,
    pendingTasks: planner.filter(t => !t.completed).length,

    totalRevisions: revision.length,
    completedRevisions: revision.filter(r => r.completed).length,

    totalTests: tests.length,
    averageTestScore:
      tests.length === 0
        ? 0
        : Math.round(
            tests.reduce(
              (sum, t) => sum + (t.percentage ?? 0),
              0
            ) / tests.length
          ),

    totalChapters: chapters.length,
    completedChapters: chapters.filter(c => c.completed).length,

    studyHours: 0,
    streak: 0,
    productivity: 0,
  }), [planner, revision, tests, chapters]);

  return { stats };
}