"use client";

import { useState } from "react";

import { Test, TestPayload } from "@/types/test";
import EditTestModal from "./EditTestModal";

interface TestCardProps {
  test: Test;

  updateTest: (
    id: string,
    data: Partial<TestPayload>
  ) => Promise<void>;

  deleteTest: (
    id: string
  ) => Promise<void>;
}

export default function TestCard({
  test,
  updateTest,
  deleteTest,
}: TestCardProps) {
  const [isEditing, setIsEditing] =
    useState(false);

  async function handleDelete() {
    if (
      !window.confirm(
        "Delete this test?"
      )
    )
      return;

    await deleteTest(test._id);
  }

  async function handleAnalyze() {
    await updateTest(test._id, {
      status: "Analyzed",
    });
  }

  const percentage =
    test.totalMarks === 0
      ? 0
      : Math.round(
          (test.obtainedMarks /
            test.totalMarks) *
            100
        );

  return (
    <>
      <div className="bg-white rounded-xl shadow-md border p-6 hover:shadow-lg transition">

        <div className="flex justify-between items-start">

          <div>

            <h2 className="text-xl font-bold">
              {test.title}
            </h2>

            <p className="text-gray-500">
              {test.subject} • {test.type}
            </p>

          </div>

          <span
            className={`px-3 py-1 rounded-full text-white ${
              test.status === "Analyzed"
                ? "bg-green-600"
                : "bg-orange-500"
            }`}
          >
            {test.status}
          </span>

        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-5">

          <div>
            <p>
              <strong>
                📖 Chapter:
              </strong>{" "}
              {test.chapter}
            </p>

            <p>
              <strong>
                📅 Date:
              </strong>{" "}
              {new Date(
                test.testDate
              ).toLocaleDateString()}
            </p>

            <p>
              <strong>
                ⏱ Duration:
              </strong>{" "}
              {test.duration} min
            </p>
          </div>

          <div>
            <p>
              <strong>
                🎯 Marks:
              </strong>{" "}
              {test.obtainedMarks}/
              {test.totalMarks}
            </p>

            <p>
              <strong>
                📈 Accuracy:
              </strong>{" "}
              {test.accuracy}%
            </p>

            <p>
              <strong>
                🏆 Rank:
              </strong>{" "}
              {test.rank}
            </p>

            <p>
              <strong>
                📊 Score:
              </strong>{" "}
              {percentage}%
            </p>
          </div>

        </div>

        {test.notes && (
          <div className="mt-4 border-t pt-4">

            <h3 className="font-semibold">
              Notes
            </h3>

            <p className="text-gray-600 mt-2">
              {test.notes}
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

          {test.status ===
            "Pending Analysis" && (
            <button
              onClick={
                handleAnalyze
              }
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
            >
              Analyze
            </button>
          )}

          <button
            onClick={
              handleDelete
            }
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>

        </div>

      </div>

      {isEditing && (
        <EditTestModal
          test={test}
          onSave={updateTest}
          onClose={() =>
            setIsEditing(false)
          }
        />
      )}
    </>
  );
}