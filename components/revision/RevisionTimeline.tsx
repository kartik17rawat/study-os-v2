"use client";

import Card from "@/components/common/Card";

export default function RevisionTimeline() {
  return (
    <Card title="Revision Timeline">

      <div className="space-y-4">

        <div className="border-l-4 border-blue-500 pl-4">

          <h3 className="font-bold">
            Today
          </h3>

          <p className="text-gray-500">
            No scheduled revisions
          </p>

        </div>

      </div>

    </Card>
  );
}