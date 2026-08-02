"use client";

import EmptyState from "@/components/common/EmptyState";
import TestCard from "./TestCard";
import { Test } from "@/types/tests";

interface Props {
  tests: Test[];
  onDelete: (id: string) => void;
}

export default function TestList({
  tests,
  onDelete,
}: Props) {

  if (tests.length === 0) {

    return (
      <EmptyState
        title="No Tests"
        description="Create your first test."
      />
    );

  }

  return (

    <div className="space-y-5">

      {tests.map(test => (

        <TestCard

          key={test.id}

          test={test}

          onDelete={onDelete}

        />

      ))}

    </div>

  );

}