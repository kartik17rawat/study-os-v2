"use client";

import { useState } from "react";
import { Test, TestPayload } from "@/types/test";

interface EditTestModalProps {
  test: Test;
  onSave: (
    id: string,
    data: Partial<TestPayload>
  ) => Promise<void>;
  onClose: () => void;
}

export default function EditTestModal({
  test,
  onSave,
  onClose,
}: EditTestModalProps) {
  const [title, setTitle] = useState(test.title);

  const [subject, setSubject] = useState<
    "Physics" | "Chemistry" | "Maths"
  >(test.subject);

  const [chapter, setChapter] = useState(test.chapter);

  const [type, setType] = useState<
    | "Chapter Test"
    | "Part Test"
    | "Mock Test"
    | "JEE Main"
    | "JEE Advanced"
  >(test.type);

  const [totalMarks, setTotalMarks] =
    useState(test.totalMarks);

  const [obtainedMarks, setObtainedMarks] =
    useState(test.obtainedMarks);

  const [accuracy, setAccuracy] =
    useState(test.accuracy);

  const [rank, setRank] =
    useState(test.rank);

  const [duration, setDuration] =
    useState(test.duration);

  const [testDate, setTestDate] = useState(
    test.testDate.split("T")[0]
  );

  const [notes, setNotes] =
    useState(test.notes);

  async function handleSave() {
    await onSave(test._id, {
      title,
      subject,
      chapter,
      type,
      totalMarks,
      obtainedMarks,
      accuracy,
      rank,
      duration,
      testDate,
      notes,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-xl p-6 w-[600px] max-h-[90vh] overflow-y-auto space-y-4">

        <h2 className="text-2xl font-bold">
          ✏️ Edit Test
        </h2>

        <input
          className="border rounded-lg p-3 w-full"
          placeholder="Test Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <select
          className="border rounded-lg p-3 w-full"
          value={subject}
          onChange={(e) =>
            setSubject(
              e.target.value as
                | "Physics"
                | "Chemistry"
                | "Maths"
            )
          }
        >
          <option>Physics</option>
          <option>Chemistry</option>
          <option>Maths</option>
        </select>

        <input
          className="border rounded-lg p-3 w-full"
          placeholder="Chapter"
          value={chapter}
          onChange={(e) =>
            setChapter(e.target.value)
          }
        />

        <select
          className="border rounded-lg p-3 w-full"
          value={type}
          onChange={(e) =>
            setType(
              e.target.value as
                | "Chapter Test"
                | "Part Test"
                | "Mock Test"
                | "JEE Main"
                | "JEE Advanced"
            )
          }
        >
          <option>Chapter Test</option>
          <option>Part Test</option>
          <option>Mock Test</option>
          <option>JEE Main</option>
          <option>JEE Advanced</option>
        </select>

        <input
          type="number"
          className="border rounded-lg p-3 w-full"
          placeholder="Total Marks"
          value={totalMarks}
          onChange={(e) =>
            setTotalMarks(Number(e.target.value))
          }
        />

        <input
          type="number"
          className="border rounded-lg p-3 w-full"
          placeholder="Obtained Marks"
          value={obtainedMarks}
          onChange={(e) =>
            setObtainedMarks(Number(e.target.value))
          }
        />

        <input
          type="number"
          className="border rounded-lg p-3 w-full"
          placeholder="Accuracy"
          value={accuracy}
          onChange={(e) =>
            setAccuracy(Number(e.target.value))
          }
        />

        <input
          type="number"
          className="border rounded-lg p-3 w-full"
          placeholder="Rank"
          value={rank}
          onChange={(e) =>
            setRank(Number(e.target.value))
          }
        />

        <input
          type="number"
          className="border rounded-lg p-3 w-full"
          placeholder="Duration (minutes)"
          value={duration}
          onChange={(e) =>
            setDuration(Number(e.target.value))
          }
        />

        <input
          type="date"
          className="border rounded-lg p-3 w-full"
          value={testDate}
          onChange={(e) =>
            setTestDate(e.target.value)
          }
        />

        <textarea
          rows={4}
          className="border rounded-lg p-3 w-full"
          placeholder="Notes"
          value={notes}
          onChange={(e) =>
            setNotes(e.target.value)
          }
        />

        <div className="flex justify-end gap-3 pt-2">

          <button
            onClick={onClose}
            className="border px-4 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}