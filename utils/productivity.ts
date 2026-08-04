import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface ProductivityData {
  score: number;

  taskScore: number;

  revisionScore: number;

  testScore: number;

  studyScore: number;

  goalScore: number;

  message: string;
}

export function calculateProductivity(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): ProductivityData {

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const taskScore =
    tasks.length === 0
      ? 0
      : Math.min(
          35,
          Math.round(
            (completedTasks / tasks.length) * 35
          )
        );

  const completedRevisions =
    revisions.filter(
      (revision) =>
        revision.status === "Completed"
    ).length;

  const revisionScore =
    revisions.length === 0
      ? 0
      : Math.min(
          20,
          Math.round(
            (completedRevisions /
              revisions.length) *
              20
          )
        );

  const analyzedTests =
    tests.filter(
      (test) =>
        test.status === "Analyzed"
    ).length;

  const testScore =
    tests.length === 0
      ? 0
      : Math.min(
          15,
          Math.round(
            (analyzedTests /
              tests.length) *
              15
          )
        );

  const today = new Date()
    .toISOString()
    .split("T")[0];

  const studyMinutes = revisions
    .filter(
      (revision) =>
        revision.revisionDate.split("T")[0] ===
        today
    )
    .reduce(
      (sum, revision) =>
        sum + revision.duration,
      0
    );

  const studyScore = Math.min(
    20,
    Math.round((studyMinutes / 180) * 20)
  );

  const goalPercent =
    tasks.length === 0
      ? 0
      : completedTasks / tasks.length;

  const goalScore = Math.min(
    10,
    Math.round(goalPercent * 10)
  );

  const score =
    taskScore +
    revisionScore +
    testScore +
    studyScore +
    goalScore;

  let message = "Let's begin!";

  if (score >= 90)
    message = "Outstanding work! 🏆";
  else if (score >= 75)
    message = "Excellent progress! 🔥";
  else if (score >= 60)
    message = "Good job! Keep pushing.";
  else if (score >= 40)
    message = "You're making progress.";
  else
    message = "Let's study more today!";

  return {
    score,

    taskScore,

    revisionScore,

    testScore,

    studyScore,

    goalScore,

    message,
  };
}