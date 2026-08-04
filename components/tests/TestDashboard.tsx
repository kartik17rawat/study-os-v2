"use client";

import AddTest from "./AddTest";
import TestList from "./TestList";
import { useTests } from "@/hooks/useTests";

export default function TestDashboard() {
  const {
    tests,
    loading,
    createTest,
    updateTest,
    deleteTest,
  } = useTests();

  const totalTests = tests.length;

  const analyzedTests = tests.filter(
    (test) => test.status === "Analyzed"
  ).length;

  const pendingTests = tests.filter(
    (test) => test.status === "Pending Analysis"
  ).length;

  const averageScore =
    totalTests === 0
      ? 0
      : Math.round(
          tests.reduce(
            (sum, test) =>
              sum +
              (test.obtainedMarks /
                test.totalMarks) *
                100,
            0
          ) / totalTests
        );

  return (
    <div className="space-y-8">

      <div className="grid md:grid-cols-4 gap-5">

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Total Tests
          </p>

          <h2 className="text-4xl font-bold text-blue-600">
            {totalTests}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Analyzed
          </p>

          <h2 className="text-4xl font-bold text-green-600">
            {analyzedTests}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Pending
          </p>

          <h2 className="text-4xl font-bold text-orange-600">
            {pendingTests}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Avg Score
          </p>

          <h2 className="text-4xl font-bold text-purple-600">
            {averageScore}%
          </h2>
        </div>

      </div>

      <AddTest
        onAdd={createTest}
      />

      <TestList
        tests={tests}
        loading={loading}
        updateTest={updateTest}
        deleteTest={deleteTest}
      />

    </div>
  );
}