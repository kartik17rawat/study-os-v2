import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface DashboardAnalytics {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;

  totalTests: number;
  analyzedTests: number;

  totalRevisions: number;
  completedRevisions: number;

  completionRate: number;
  averageTestScore: number;

  studyMinutes: number;

  subjectStats: {
    Physics: number;
    Chemistry: number;
    Maths: number;
  };

  weeklyStudyHours: number[];

  weakTopics: string[];
}

export function buildAnalytics(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): DashboardAnalytics {
  const completedTasks = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const analyzedTests = tests.filter(
    (t) => t.status === "Analyzed"
  ).length;

  const completedRevisions =
    revisions.filter(
      (r) => r.status === "Completed"
    ).length;

  const completionRate =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks /
            tasks.length) *
            100
        );

  const averageTestScore =
    tests.length === 0
      ? 0
      : Math.round(
          tests.reduce(
            (sum, t) =>
              sum +
              (t.obtainedMarks /
                t.totalMarks) *
                100,
            0
          ) / tests.length
        );

  const studyMinutes =
    revisions.reduce(
      (sum, r) =>
        sum + r.duration,
      0
    );

  const subjectStats = {
    Physics: 0,
    Chemistry: 0,
    Maths: 0,
  };

  tasks.forEach((task) => {
    if (
      task.status === "Completed"
    ) {
      subjectStats[
        task.subject as keyof typeof subjectStats
      ]++;
    }
  });

  const weakTopics = tests
    .filter(
      (t) =>
        (t.obtainedMarks /
          t.totalMarks) *
          100 <
        50
    )
    .map((t) => t.chapter);

  return {
    totalTasks: tasks.length,
    completedTasks,
    pendingTasks:
      tasks.length -
      completedTasks,

    totalTests: tests.length,
    analyzedTests,

    totalRevisions:
      revisions.length,
    completedRevisions,

    completionRate,
    averageTestScore,

    studyMinutes,

    subjectStats,

    weeklyStudyHours: [
      2,
      3,
      4,
      5,
      6,
      3,
      4,
    ],

    weakTopics,
  };
}