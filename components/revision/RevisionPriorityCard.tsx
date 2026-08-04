"use client";

import { SmartRevision } from "@/lib/ai/revisionScheduler";

interface Props {
  item: SmartRevision;
}

export default function RevisionPriorityCard({
  item,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow border p-5">

      <div className="flex justify-between items-center">

        <div>

          <h3 className="text-lg font-bold">
            {item.revision.title}
          </h3>

          <p className="text-gray-500">
            {item.revision.subject} • {item.revision.chapter}
          </p>

        </div>

        <div className="text-right">

          <div className="text-red-600 font-bold">
            ⭐ {item.priority}
          </div>

        </div>

      </div>

      <div className="mt-4">

        <p className="text-sm text-gray-600">
          {item.reason || "General revision recommended"}
        </p>

      </div>

    </div>
  );
}