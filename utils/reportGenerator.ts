import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";
import { StudyReport } from "@/types/report";

export function generateStudyReport(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[],
  studyStreak: number
): StudyReport {
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const completedTests = tests.filter(
    (test) =>
      test.status === "Completed" ||
      test.status === "Analyzed"
  ).length;

  const completedRevisions = revisions.filter(
    (revision) =>
      revision.status === "Completed"
  ).length;

  const studyMinutes = revisions.reduce(
    (sum, revision) => sum + revision.duration,
    0
  );

  const productivity =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks / tasks.length) * 100
        );

  const subjects = ["Physics", "Chemistry", "Maths"];

  const completedBySubject: Record<
    string,
    number
  > = {
    Physics: 0,
    Chemistry: 0,
    Maths: 0,
  };

  tasks
    .filter(
      (task) =>
        task.status === "Completed"
    )
    .forEach((task) => {
      completedBySubject[task.subject]++;
    });

  const strongestSubject = subjects.reduce(
    (best, current) =>
      completedBySubject[current] >
      completedBySubject[best]
        ? current
        : best
  );

  const weakestSubject = subjects.reduce(
    (worst, current) =>
      completedBySubject[current] <
      completedBySubject[worst]
        ? current
        : worst
  );

  return {
    date: new Date().toLocaleDateString(),

    totalTasks: tasks.length,
    completedTasks,
    pendingTasks:
      tasks.length - completedTasks,

    totalTests: tests.length,
    completedTests,

    totalRevisions:
      revisions.length,
    completedRevisions,

    studyMinutes,

    productivity,

    studyStreak,

    strongestSubject,

    weakestSubject,
  };
}