"use client";

import { useState } from "react";
import { TestPayload } from "@/types/test";

interface AddTestProps {
  onAdd: (test: TestPayload) => Promise<void>;
}

export default function AddTest({
  onAdd,
}: AddTestProps) {
  const today = new Date().toISOString().split("T")[0];

  const [title, setTitle] = useState("");

  const [subject, setSubject] = useState<
    "Physics" | "Chemistry" | "Maths"
  >("Physics");

  const [chapter, setChapter] = useState("");

  const [type, setType] = useState<
    | "Chapter Test"
    | "Part Test"
    | "Mock Test"
    | "JEE Main"
    | "JEE Advanced"
  >("Chapter Test");

  const [totalMarks, setTotalMarks] = useState(300);

  const [obtainedMarks, setObtainedMarks] = useState(0);

  const [accuracy, setAccuracy] = useState(0);

  const [rank, setRank] = useState(0);

  const [duration, setDuration] = useState(180);

  const [testDate, setTestDate] = useState(today);

  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!title.trim()) {
      alert("Please enter test title");
      return;
    }

    try {
      setLoading(true);

      await onAdd({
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
        status: "Pending Analysis",
        notes,
      });

      setTitle("");
      setSubject("Physics");
      setChapter("");
      setType("Chapter Test");
      setTotalMarks(300);
      setObtainedMarks(0);
      setAccuracy(0);
      setRank(0);
      setDuration(180);
      setTestDate(today);
      setNotes("");

      alert("Test Added Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to add test");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">

      <h2 className="text-2xl font-bold">
        📝 Add Test
      </h2>

      <input
        className="border rounded-lg p-3 w-full"
        placeholder="Test Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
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
        onChange={(e) => setChapter(e.target.value)}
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
        placeholder="Accuracy (%)"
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
        className="border rounded-lg p-3 w-full"
        rows={4}
        placeholder="Notes"
        value={notes}
        onChange={(e) =>
          setNotes(e.target.value)
        }
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg p-3 w-full"
      >
        {loading ? "Saving..." : "Add Test"}
      </button>

    </div>
  );
}