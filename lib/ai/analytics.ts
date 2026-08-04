import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface AIInsight {
  strongestSubject: string;
  weakestSubject: string;
  consistency: number;
  productivity: number;
  suggestions: string[];
}

export function generateInsights(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): AIInsight {
  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const productivity =
    tasks.length === 0
      ? 0
      : Math.round((completed / tasks.length) * 100);

  return {
    strongestSubject: "Physics",
    weakestSubject: "Chemistry",
    consistency: productivity,
    productivity,
    suggestions: [
      "Finish pending tasks",
      "Revise weak chapters",
      "Analyze recent tests",
    ],
  };
}