import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface AIPlanItem {
  title: string;
  subject: string;
  chapter: string;
  type: "Task" | "Revision" | "Test";
  priority: number;
  estimatedMinutes: number;
  reason: string;
}

export function generateDailyPlan(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[],
  availableMinutes = 360
): AIPlanItem[] {
  const plan: AIPlanItem[] = [];

  // Pending Tasks
  tasks
    .filter((task) => task.status === "Pending")
    .forEach((task) => {
      plan.push({
        title: task.title,
        subject: task.subject,
        chapter: task.chapter,
        type: "Task",
        priority:
          task.priority === "High"
            ? 100
            : task.priority === "Medium"
            ? 70
            : 40,
        estimatedMinutes: 60,
        reason: "Pending study task",
      });
    });

  // Upcoming Tests
  tests
    .filter((test) => test.status !== "Analyzed")
    .forEach((test) => {
      plan.push({
        title: test.title,
        subject: test.subject,
        chapter: test.chapter,
        type: "Test",
        priority: 90,
        estimatedMinutes: 90,
        reason: "Upcoming test",
      });
    });

  // Pending Revisions
  revisions
    .filter(
      (revision) => revision.status !== "Completed"
    )
    .forEach((revision) => {
      plan.push({
        title: revision.title,
        subject: revision.subject,
        chapter: revision.chapter,
        type: "Revision",
        priority: 80,
        estimatedMinutes: revision.duration,
        reason: "Pending revision",
      });
    });

  // Highest priority first
  plan.sort(
    (a, b) => b.priority - a.priority
  );

  const finalPlan: AIPlanItem[] = [];
  let usedMinutes = 0;

  for (const item of plan) {
    if (
      usedMinutes + item.estimatedMinutes >
      availableMinutes
    ) {
      continue;
    }

    finalPlan.push(item);
    usedMinutes += item.estimatedMinutes;
  }

  return finalPlan;
}