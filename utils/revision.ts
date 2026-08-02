import { Revision } from "@/types/revision";

export function calculateRevisionStats(
  revisions: Revision[]
) {

  const total =
    revisions.length;

  const completed =
    revisions.filter(
      r => r.completed
    ).length;

  const pending =
    total - completed;

  const completion =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  return {

    total,

    completed,

    pending,

    completion,

  };

}