"use client";

import { Revision } from "@/types/revision";

interface UpcomingRevisionsProps {
  revisions: Revision[];
}

export default function UpcomingRevisions({
  revisions,
}: UpcomingRevisionsProps) {
  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold">
          📖 Upcoming Revisions
        </h2>

        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-semibold">
          {revisions.length}
        </span>

      </div>

      {revisions.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">
            No upcoming revisions.
          </p>
        </div>
      ) : (
        <div className="space-y-4">

          {revisions.map((revision) => (

            <div
              key={revision._id}
              className="flex justify-between items-center border rounded-lg p-4 hover:bg-gray-50 transition"
            >

              <div>

                <h3 className="font-semibold text-lg">
                  {revision.title}
                </h3>

                <p className="text-gray-500">
                  {revision.subject}
                </p>

                <p className="text-sm text-gray-400">
                  {revision.stage}
                </p>

              </div>

              <div className="text-right">

                <p className="font-semibold text-blue-600">
                  {new Date(
                    revision.revisionDate
                  ).toLocaleDateString()}
                </p>

                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
                    revision.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {revision.status}
                </span>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}