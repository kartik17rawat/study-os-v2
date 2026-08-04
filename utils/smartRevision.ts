import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface SmartRevisionItem {
  chapter: string;

  subject: string;

  priority: number;

  reason: string;

  daysSinceRevision: number;

  lastRevisionDate?: string;
}

export function buildSmartRevisionQueue(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): SmartRevisionItem[] {
  const chapterMap = new Map<string, SmartRevisionItem>();

  const today = new Date();

  /* ---------- Pending Tasks ---------- */

  tasks
    .filter(
      (task) =>
        task.status === "Pending"
    )
    .forEach((task) => {
      chapterMap.set(task.chapter, {
        chapter: task.chapter,

        subject: task.subject,

        priority: 30,

        reason: "Pending task",

        daysSinceRevision: 999,
      });
    });

  /* ---------- Low Test Scores ---------- */

  tests.forEach((test) => {
    const score =
      (test.obtainedMarks /
        test.totalMarks) *
      100;

    if (score < 50) {
      const current =
        chapterMap.get(test.chapter);

      chapterMap.set(test.chapter, {
        chapter: test.chapter,

        subject: test.subject,

        priority:
          (current?.priority ?? 0) + 40,

        reason: "Low test score",

        daysSinceRevision:
          current?.daysSinceRevision ??
          999,
      });
    }
  });

  /* ---------- Last Revision ---------- */

  revisions.forEach((revision) => {
    const revisionDate = new Date(
      revision.revisionDate
    );

    const diffDays = Math.floor(
      (today.getTime() -
        revisionDate.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    const current =
      chapterMap.get(revision.chapter);

    if (!current) {
      chapterMap.set(revision.chapter, {
        chapter: revision.chapter,

        subject: revision.subject,

        priority: diffDays,

        reason:
          "Needs periodic revision",

        daysSinceRevision:
          diffDays,

        lastRevisionDate:
          revision.revisionDate,
      });
    } else {
      current.priority += diffDays;

      current.daysSinceRevision =
        diffDays;

      current.lastRevisionDate =
        revision.revisionDate;
    }
  });

  return Array.from(
    chapterMap.values()
  ).sort(
    (a, b) =>
      b.priority - a.priority
  );
}