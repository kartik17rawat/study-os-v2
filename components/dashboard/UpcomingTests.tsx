"use client";

import Card from "@/components/common/Card";
import EmptyState from "@/components/common/EmptyState";

export default function UpcomingTests() {

  const tests: any[] = [];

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

      {tests.map(test => (

        <div key={test.id}>

          {test.name}

        </div>

      ))}

    </Card>

  );

}