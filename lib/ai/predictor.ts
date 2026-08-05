import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface Prediction {
  estimatedCompletion: number;
  estimatedStudyHours: number;
  confidence: number;
}

export function predictPerformance(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): Prediction {
  const completed = tasks.filter((task) => task.status === "Completed").length;

  const estimatedCompletion =
    tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

  const estimatedStudyHours =
    tasks.reduce((sum, task) => sum + (task.estimatedTime ?? 0), 0) / 60;

  let confidence = 100;

  if (tests.length > 0) {
    confidence -= Math.min(tests.length * 2, 20);
  }

  if (revisions.length > 0) {
    confidence += Math.min(revisions.length, 10);
  }

  confidence = Math.max(0, Math.min(100, confidence));

  return {
    estimatedCompletion,
    estimatedStudyHours,
    confidence,
  };
}
