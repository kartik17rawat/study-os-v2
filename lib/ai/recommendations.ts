import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface AIRecommendation {
  title: string;
  subject: string;
  chapter: string;
  priority: number;
  reason: string;
  action: "Study" | "Revise" | "Practice";
}

export function generateRecommendations(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): AIRecommendation[] {
  const recommendations: AIRecommendation[] = [];

  tasks
    .filter((task) => task.status === "Pending")
    .forEach((task) => {
      recommendations.push({
        title: task.title,
        subject: task.subject,
        chapter: task.chapter,
        priority:
          task.priority === "High"
            ? 100
            : task.priority === "Medium"
            ? 75
            : 50,
        reason: "Pending study task",
        action: "Study",
      });
    });

  tests
    .filter((test) => test.status !== "Analyzed")
    .forEach((test) => {
      recommendations.push({
        title: test.title,
        subject: test.subject,
        chapter: test.chapter,
        priority: 90,
        reason: "Upcoming test",
        action: "Practice",
      });
    });

  revisions
    .filter((revision) => revision.status !== "Completed")
    .forEach((revision) => {
      recommendations.push({
        title: revision.title,
        subject: revision.subject,
        chapter: revision.chapter,
        priority: 80,
        reason: "Pending revision",
        action: "Revise",
      });
    });

  recommendations.sort((a, b) => b.priority - a.priority);

  return recommendations;
}