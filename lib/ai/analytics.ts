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
  const completed = tasks.filter((task) => task.status === "Completed").length;

  const productivity =
    tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

  const subjectCount = {
    Physics: tasks.filter((t) => t.subject === "Physics").length,
    Chemistry: tasks.filter((t) => t.subject === "Chemistry").length,
    Maths: tasks.filter((t) => t.subject === "Maths").length,
  };

  const strongestSubject = Object.entries(subjectCount).sort(
    (a, b) => b[1] - a[1]
  )[0][0];

  const weakestSubject = Object.entries(subjectCount).sort(
    (a, b) => a[1] - b[1]
  )[0][0];

  const consistency = Math.min(100, productivity + revisions.length * 2);

  return {
    strongestSubject,
    weakestSubject,
    consistency,
    productivity,
    suggestions: [
      "Finish pending tasks.",
      "Revise weak chapters.",
      tests.length > 0
        ? "Prepare for upcoming tests."
        : "No upcoming tests scheduled.",
    ],
  };
}
