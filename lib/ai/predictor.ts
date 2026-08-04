import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface AIPrediction {
  predictedProductivity: number;
  weeklyTrend: "Improving" | "Stable" | "Declining";
  burnoutRisk: "Low" | "Medium" | "High";
  estimatedGoalCompletion: number;
  message: string;
}

export function predictPerformance(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): AIPrediction {
  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const productivity =
    tasks.length === 0
      ? 0
      : Math.round((completed / tasks.length) * 100);

  return {
    predictedProductivity: productivity,
    weeklyTrend:
      productivity >= 80
        ? "Improving"
        : productivity >= 50
        ? "Stable"
        : "Declining",
    burnoutRisk: "Low",
    estimatedGoalCompletion: productivity,
    message:
      productivity >= 75
        ? "Excellent work!"
        : "Stay consistent to reach your goals.",
  };
}