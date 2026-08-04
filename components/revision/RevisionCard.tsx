"use client";

import { useState } from "react";

import {
  Revision,
  RevisionPayload,
} from "@/types/revision";

import EditRevisionModal from "./EditRevisionModal";

interface RevisionCardProps {
  revision: Revision;

  updateRevision: (
    id: string,
    data: Partial<RevisionPayload>
  ) => Promise<void>;

  deleteRevision: (
    id: string
  ) => Promise<void>;
}

export default function RevisionCard({
  revision,
  updateRevision,
  deleteRevision,
}: RevisionCardProps) {
  const [isEditing, setIsEditing] =
    useState(false);

  async function handleToggle() {
    await updateRevision(revision._id, {
      status:
        revision.status === "Pending"
          ? "Completed"
          : "Pending",
    });
  }

  async function handleDelete() {
    if (
      !window.confirm(
        "Delete this revision?"
      )
    )
      return;

    await deleteRevision(
      revision._id
    );
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow-md border p-6 hover:shadow-lg transition">

        <div className="flex justify-between items-start">

          <div>

            <h2 className="text-xl font-bold">
              {revision.title}
            </h2>

            <p className="text-gray-500">
              {revision.subject}
            </p>

          </div>

          <span
            className={`px-3 py-1 rounded-full text-white ${
              revision.status ===
              "Completed"
                ? "bg-green-600"
                : "bg-orange-500"
            }`}
          >
            {revision.status}
          </span>

        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-5">

          <div>

            <p>
              <strong>
                📖 Chapter:
              </strong>{" "}
              {revision.chapter}
            </p>

            <p>
              <strong>
                🔁 Stage:
              </strong>{" "}
              {revision.stage}
            </p>

          </div>

          <div>

            <p>
              <strong>
                📅 Date:
              </strong>{" "}
              {new Date(
                revision.revisionDate
              ).toLocaleDateString()}
            </p>

            <p>
              <strong>
                ⏱ Duration:
              </strong>{" "}
              {revision.duration} min
            </p>

          </div>

        </div>

        {revision.notes && (
          <div className="mt-5 border-t pt-4">

            <h3 className="font-semibold">
              Notes
            </h3>

            <p className="text-gray-600 mt-2">
              {revision.notes}
            </p>

          </div>
        )}

        <div className="flex gap-3 mt-6">

          <button
            onClick={() =>
              setIsEditing(true)
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={handleToggle}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            {revision.status ===
            "Pending"
              ? "Complete"
              : "Undo"}
          </button>

          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>

        </div>

      </div>

      {isEditing && (
        <EditRevisionModal
          revision={revision}
          onSave={updateRevision}
          onClose={() =>
            setIsEditing(false)
          }
        />
      )}
    </>
  );
}