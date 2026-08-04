"use client";

import { useSmartRevision } from "@/hooks/useSmartRevision";
import RevisionPriorityCard from "./RevisionPriorityCard";

export default function SmartRevisionQueue() {
  const { queue } = useSmartRevision();

  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          🧠 Smart Revision Queue
        </h2>

        <p className="text-gray-500 mt-1">
          AI-ranked revision recommendations
        </p>

      </div>

      {queue.length === 0 ? (

        <p className="text-gray-500">
          No pending revisions 🎉
        </p>

      ) : (

        <div className="space-y-4">

          {queue.map((item) => (

            <RevisionPriorityCard
              key={item.revision._id}
              item={item}
            />

          ))}

        </div>

      )}

    </div>
  );
}