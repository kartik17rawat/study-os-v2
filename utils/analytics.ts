import { AnalyticsStats } from "@/types/analytics";

export function defaultAnalytics(): AnalyticsStats {
  return {
    totalStudyHours: 0,
    averageStudyHours: 0,
    tasksCompleted: 0,
    revisionsCompleted: 0,
    testsCompleted: 0,
    averageScore: 0,
    productivity: 0,
  };
}
