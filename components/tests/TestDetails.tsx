"use client";

import { Test } from "@/types/tests";

interface Props {
  test: Test | null;
}

export default function TestDetails({ test }: Props) {
  if (!test) return null;

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-3xl font-bold">{test.title}</h2>

      <div className="mt-6 space-y-3">
        <p>Subject : {test.subject}</p>

        <p>Type : {test.type}</p>

        <p>Date : {test.date}</p>

        <p>
          Marks : {test.obtainedMarks}/{test.totalMarks}
        </p>

        <p>Percentage : {test.percentage}%</p>

        <p>Accuracy : {test.accuracy}%</p>

        <p>Rank : {test.rank}</p>

        <p>Duration : {test.duration} min</p>

        <p>Notes :</p>

        <div className="bg-gray-100 rounded-lg p-3">
          {test.notes || "No Notes"}
        </div>
      </div>
    </div>
  );
}
