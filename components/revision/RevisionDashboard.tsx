"use client";

import AddRevision from "./AddRevision";
import RevisionList from "./RevisionList";

import { useRevisions } from "@/hooks/useRevisions";

export default function RevisionDashboard() {
  const {
    revisions,
    loading,
    createRevision,
    updateRevision,
    deleteRevision,
  } = useRevisions();

  const total = revisions.length;

  const completed = revisions.filter(
    (r) => r.status === "Completed"
  ).length;

  const pending = revisions.filter(
    (r) => r.status === "Pending"
  ).length;

  const totalMinutes = revisions.reduce(
    (sum, r) => sum + r.duration,
    0
  );

  const completion =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div className="space-y-8">

      <div className="grid md:grid-cols-5 gap-5">

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Total
          </p>

          <h2 className="text-4xl font-bold text-blue-600">
            {total}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Completed
          </p>

          <h2 className="text-4xl font-bold text-green-600">
            {completed}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Pending
          </p>

          <h2 className="text-4xl font-bold text-orange-600">
            {pending}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Study Minutes
          </p>

          <h2 className="text-4xl font-bold text-purple-600">
            {totalMinutes}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Completion
          </p>

          <h2 className="text-4xl font-bold text-indigo-600">
            {completion}%
          </h2>
        </div>

      </div>

      <AddRevision
        onAdd={createRevision}
      />

      <RevisionList
        revisions={revisions}
        loading={loading}
        updateRevision={updateRevision}
        deleteRevision={deleteRevision}
      />

    </div>
  );
}