"use client";

import Card from "@/components/common/Card";
import EmptyState from "@/components/common/EmptyState";

interface Test {
  id: string;
  name: string;
}

export default function UpcomingTests() {
  const tests: Test[] = [];

  if (tests.length === 0) {
    return (
      <EmptyState
        title="No Upcoming Tests"
        description="Add a test from the Test Planner."
      />
    );
  }

  return (
    <Card title="Upcoming Tests">
      {tests.map((test) => (
        <div
          key={test.id}
          className="border-b py-3"
        >
          {test.name}
        </div>
      ))}
    </Card>
  );
}
