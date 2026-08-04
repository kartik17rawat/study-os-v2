import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";

export interface SearchResult {
  id: string;
  type: "Task" | "Test" | "Revision";
  title: string;
  subject: string;
  chapter: string;
  date: string;
}

export function globalSearch(
  query: string,
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): SearchResult[] {
  const search = query.trim().toLowerCase();

  if (!search) return [];

  const results: SearchResult[] = [];

  // ---------- Tasks ----------

  tasks.forEach((task) => {
    if (
      task.title.toLowerCase().includes(search) ||
      task.subject.toLowerCase().includes(search) ||
      task.chapter.toLowerCase().includes(search)
    ) {
      results.push({
        id: task._id,
        type: "Task",
        title: task.title,
        subject: task.subject,
        chapter: task.chapter,
        date: task.dueDate,
      });
    }
  });

  // ---------- Tests ----------

  tests.forEach((test) => {
    if (
      test.title.toLowerCase().includes(search) ||
      test.subject.toLowerCase().includes(search) ||
      test.chapter.toLowerCase().includes(search)
    ) {
      results.push({
        id: test._id,
        type: "Test",
        title: test.title,
        subject: test.subject,
        chapter: test.chapter,
        date: test.testDate,
      });
    }
  });

  // ---------- Revisions ----------

  revisions.forEach((revision) => {
    if (
      revision.title.toLowerCase().includes(search) ||
      revision.subject.toLowerCase().includes(search) ||
      revision.chapter.toLowerCase().includes(search)
    ) {
      results.push({
        id: revision._id,
        type: "Revision",
        title: revision.title,
        subject: revision.subject,
        chapter: revision.chapter,
        date: revision.revisionDate,
      });
    }
  });

  return results.sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime()
  );
}