"use client";

import { Test, TestPayload } from "@/types/test";
import TestCard from "./TestCard";

interface TestListProps {
  tests: Test[];
  loading: boolean;

  updateTest: (
    id: string,
    data: Partial<TestPayload>
  ) => Promise<void>;

  deleteTest: (
    id: string
  ) => Promise<void>;
}

export default function TestList({
  tests,
  loading,
  updateTest,
  deleteTest,
}: TestListProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center">
        <h2 className="text-xl font-bold">
          Loading Tests...
        </h2>
      </div>
    );
  }

  if (tests.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center">

        <h2 className="text-2xl font-bold">
          📝 No Tests Found
        </h2>

        <p className="text-gray-500 mt-2">
          Add your first test.
        </p>

      </div>
    );
  }

  return (
    <div className="space-y-5">

      {tests.map((test) => (
        <TestCard
          key={test._id}
          test={test}
          updateTest={updateTest}
          deleteTest={deleteTest}
        />
      ))}

    </div>
  );
}