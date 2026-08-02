"use client";

import Card from "@/components/common/Card";
import EmptyState from "@/components/common/EmptyState";

export default function TodaysRevisions() {

  const revisions: any[] = [];

  if (revisions.length === 0) {

    return (

      <EmptyState

        title="No Revisions Today"

        description="Great! Nothing scheduled."

      />

    );

  }

  return (

    <Card title="Today's Revisions">

      {revisions.map(revision => (

        <div
          key={revision.id}
          className="border-b py-3"
        >

          <h3 className="font-semibold">

            {revision.topic}

          </h3>

          <p className="text-gray-500">

            {revision.subject}

          </p>

        </div>

      ))}

    </Card>

  );

}