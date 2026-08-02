import { Chapter } from "@/types/chapters";

export function calculateChapterStats(
  chapters: Chapter[]
) {

  const total = chapters.length;

  const completed =
    chapters.filter(
      c => c.status === "Completed"
    ).length;

  const inProgress =
    chapters.filter(
      c => c.status === "In Progress"
    ).length;

  const pending =
    chapters.filter(
      c => c.status === "Not Started"
    ).length;

  return {
    total,
    completed,
    inProgress,
    pending,
  };
}