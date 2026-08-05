"use client";

import { Test } from "@/types/tests";

interface Props {
  tests: Test[];
}

export default function TestAnalysis({ tests }: Props) {
  const average =
    tests.length === 0
      ? 0
      : Math.round(
          tests.reduce((sum, t) => sum + t.percentage, 0) / tests.length
        );

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold">Analysis</h2>

      <div className="mt-6">
        <p>Average Score</p>

        <h2 className="text-5xl font-bold text-blue-600">{average}%</h2>
      </div>
    </div>
  );
}
