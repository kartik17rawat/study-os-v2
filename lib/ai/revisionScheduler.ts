import { Revision } from "@/types/revision";
import { Test } from "@/types/test";

export interface SmartRevision {
  revision: Revision;
  priority: number;
  reason: string;
}

export function buildSmartRevisionQueue(
  revisions: Revision[],
  tests: Test[]
): SmartRevision[] {
  const today = new Date();

  return revisions
    .filter(
      (revision) =>
        revision.status !== "Completed"
    )
    .map((revision) => {
      let priority = 0;
      const reasons: string[] = [];

      // Days since scheduled revision
      const revisionDate = new Date(
        revision.revisionDate
      );

      const days = Math.floor(
        (today.getTime() -
          revisionDate.getTime()) /
          (1000 * 60 * 60 * 24)
      );

      if (days >= 14) {
        priority += 50;
        reasons.push(
          "More than 14 days since revision"
        );
      } else if (days >= 7) {
        priority += 30;
        reasons.push(
          "More than 7 days since revision"
        );
      }

      // Difficulty
      if (revision.difficulty === "Hard") {
        priority += 30;
        reasons.push("Hard topic");
      } else if (
        revision.difficulty === "Medium"
      ) {
        priority += 15;
      }

      // Test performance
      const relatedTest = tests.find(
        (test) =>
          test.subject === revision.subject &&
          test.chapter === revision.chapter
      );

      if (relatedTest) {
        const score =
          (relatedTest.obtainedMarks /
            relatedTest.totalMarks) *
          100;

        if (score < 40) {
          priority += 40;
          reasons.push(
            "Very low test score"
          );
        } else if (score < 60) {
          priority += 20;
          reasons.push(
            "Average test score"
          );
        }
      }

      return {
        revision,
        priority,
        reason: reasons.join(", "),
      };
    })
    .sort(
      (a, b) =>
        b.priority - a.priority
    );
}