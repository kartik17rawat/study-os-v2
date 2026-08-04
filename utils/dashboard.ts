import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface DashboardData {
  todayTasks: Task[];

  upcomingTests: Test[];

  upcomingRevisions: Revision[];

  upcomingDeadlines: {
    id: string;
    title: string;
    type: "Task" | "Test" | "Revision";
    subject: string;
    date: string;
  }[];

  totalTasks: number;
  completedTasks: number;

  totalTests: number;
  analyzedTests: number;

  totalRevisions: number;
  completedRevisions: number;

  studyStreak: number;

  goalProgress: number;

  todayStudyMinutes: number;

  weeklyStudyHours: number[];

  subjectProgress: {
    Physics: number;
    Chemistry: number;
    Maths: number;
  };
}

export function buildDashboard(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): DashboardData {
  const today = new Date().toISOString().split("T")[0];

  /* ---------------- Today's Tasks ---------------- */

  const todayTasks = tasks.filter(
    (task) =>
      task.dueDate?.split("T")[0] === today
  );

  /* ---------------- Upcoming Tests ---------------- */

  const upcomingTests = tests
    .filter(
      (test) =>
        new Date(test.testDate) >=
        new Date(today)
    )
    .sort(
      (a, b) =>
        new Date(a.testDate).getTime() -
        new Date(b.testDate).getTime()
    )
    .slice(0, 5);

  /* ---------------- Upcoming Revisions ---------------- */

  const upcomingRevisions = revisions
    .filter(
      (revision) =>
        new Date(
          revision.revisionDate
        ) >= new Date(today)
    )
    .sort(
      (a, b) =>
        new Date(
          a.revisionDate
        ).getTime() -
        new Date(
          b.revisionDate
        ).getTime()
    )
    .slice(0, 5);

  /* ---------------- Upcoming Deadlines ---------------- */

  const upcomingDeadlines = [
    ...todayTasks.map((task) => ({
      id: task._id,
      title: task.title,
      type: "Task" as const,
      subject: task.subject,
      date: task.dueDate,
    })),

    ...upcomingTests.map((test) => ({
      id: test._id,
      title: test.title,
      type: "Test" as const,
      subject: test.subject,
      date: test.testDate,
    })),

    ...upcomingRevisions.map((revision) => ({
      id: revision._id,
      title: revision.title,
      type: "Revision" as const,
      subject: revision.subject,
      date: revision.revisionDate,
    })),
  ].sort(
    (a, b) =>
      new Date(a.date).getTime() -
      new Date(b.date).getTime()
  );

  /* ---------------- Statistics ---------------- */

  const completedTasks = tasks.filter(
    (task) =>
      task.status === "Completed"
  ).length;

  const analyzedTests = tests.filter(
    (test) =>
      test.status === "Analyzed"
  ).length;

  const completedRevisions =
    revisions.filter(
      (revision) =>
        revision.status === "Completed"
    ).length;

  /* ---------------- Subject Progress ---------------- */

  const subjectProgress = {
    Physics: tasks.filter(
      (task) =>
        task.subject === "Physics" &&
        task.status === "Completed"
    ).length,

    Chemistry: tasks.filter(
      (task) =>
        task.subject === "Chemistry" &&
        task.status === "Completed"
    ).length,

    Maths: tasks.filter(
      (task) =>
        task.subject === "Maths" &&
        task.status === "Completed"
    ).length,
  };

  /* ---------------- Today's Study Time ---------------- */

  const todayStudyMinutes =
    revisions
      .filter(
        (revision) =>
          revision.revisionDate.split(
            "T"
          )[0] === today
      )
      .reduce(
        (sum, revision) =>
          sum + revision.duration,
        0
      );

  /* ---------------- Weekly Hours ---------------- */

  const weeklyStudyHours =
    new Array(7).fill(0);

  const now = new Date();

  revisions.forEach((revision) => {
    const revisionDate = new Date(
      revision.revisionDate
    );

    const diff = Math.floor(
      (now.getTime() -
        revisionDate.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    if (diff >= 0 && diff < 7) {
      weeklyStudyHours[6 - diff] +=
        revision.duration / 60;
    }
  });

  /* ---------------- Goal Progress ---------------- */

  const goalProgress =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks /
            tasks.length) *
            100
        );

  /* ---------------- Study Streak ---------------- */

  const studyDates =
    new Set<string>();

  tasks
    .filter(
      (task) =>
        task.status === "Completed"
    )
    .forEach((task) =>
      studyDates.add(
        new Date(task.dueDate)
          .toISOString()
          .split("T")[0]
      )
    );

  revisions
    .filter(
      (revision) =>
        revision.status === "Completed"
    )
    .forEach((revision) =>
      studyDates.add(
        new Date(
          revision.revisionDate
        )
          .toISOString()
          .split("T")[0]
      )
    );

  tests
    .filter(
      (test) =>
        test.status === "Analyzed"
    )
    .forEach((test) =>
      studyDates.add(
        new Date(test.testDate)
          .toISOString()
          .split("T")[0]
      )
    );

  let studyStreak = 0;

  const currentDate = new Date();

  while (true) {
    const date =
      currentDate
        .toISOString()
        .split("T")[0];

    if (!studyDates.has(date))
      break;

    studyStreak++;

    currentDate.setDate(
      currentDate.getDate() - 1
    );
  }

  /* ---------------- Return ---------------- */

  return {
    todayTasks,

    upcomingTests,

    upcomingRevisions,

    upcomingDeadlines,

    totalTasks: tasks.length,

    completedTasks,

    totalTests: tests.length,

    analyzedTests,

    totalRevisions:
      revisions.length,

    completedRevisions,

    studyStreak,

    goalProgress,

    todayStudyMinutes,

    weeklyStudyHours,

    subjectProgress,
  };
}