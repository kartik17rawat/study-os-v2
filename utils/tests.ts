import { Test, TestStats } from "@/types/tests";

export function calculateTestStats(
  tests: Test[]
): TestStats {

  const total = tests.length;

  const completed =
    tests.filter(
      test => test.completed
    ).length;

  const pending =
    total - completed;

  const average =
    total === 0
      ? 0
      : Math.round(
          tests.reduce(
            (sum, test) =>
              sum + test.percentage,
            0
          ) / total
        );

  const highest =
    total === 0
      ? 0
      : Math.max(
          ...tests.map(
            test => test.percentage
          )
        );

  const lowest =
    total === 0
      ? 0
      : Math.min(
          ...tests.map(
            test => test.percentage
          )
        );

  const averageAccuracy =
    total === 0
      ? 0
      : Math.round(
          tests.reduce(
            (sum, test) =>
              sum + test.accuracy,
            0
          ) / total
        );

  return {
    total,
    completed,
    pending,
    average,
    highest,
    lowest,
    averageAccuracy,
  };

}