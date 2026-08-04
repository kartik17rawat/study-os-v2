"use client";

import {
  Revision,
  RevisionPayload,
} from "@/types/revision";

import RevisionCard from "./RevisionCard";

interface RevisionListProps {
  revisions: Revision[];
  loading: boolean;

  updateRevision: (
    id: string,
    data: Partial<RevisionPayload>
  ) => Promise<void>;

  deleteRevision: (
    id: string
  ) => Promise<void>;
}

export default function RevisionList({
  revisions,
  loading,
  updateRevision,
  deleteRevision,
}: RevisionListProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center">
        <h2 className="text-xl font-bold">
          Loading Revisions...
        </h2>
      </div>
    );
  }

  if (revisions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center">

        <h2 className="text-2xl font-bold">
          📖 No Revisions Found
        </h2>

        <p className="text-gray-500 mt-2">
          Add your first revision session.
        </p>

      </div>
    );
  }

  return (
    <div className="space-y-5">

      {revisions.map((revision) => (
        <RevisionCard
          key={revision._id}
          revision={revision}
          updateRevision={updateRevision}
          deleteRevision={deleteRevision}
        />
      ))}

    </div>
  );
}