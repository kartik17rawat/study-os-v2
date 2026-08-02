"use client";

import { useState } from "react";
import { Test } from "@/types/tests";

interface Props {
  onSave: (test: Test) => void;
}

export default function TestEditor({
  onSave,
}: Props) {

  const [title, setTitle] = useState("");
  const [chapter, setChapter] = useState("");

  function save() {

    const now =
      new Date().toISOString();

    onSave({
      id: crypto.randomUUID(),
      title,
      subject: "Physics",
      chapter,
      type: "Chapter Test",
      date: now,
      totalMarks: 100,
      obtainedMarks: 0,
      percentage: 0,
      accuracy: 0,
      rank: 0,
      duration: 180,
      completed: false,
      notes: "",
      createdAt: now,
      updatedAt: now,
    });

    setTitle("");
    setChapter("");
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-4">

      <input
        className="border rounded-lg p-3 w-full"
        placeholder="Test Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        className="border rounded-lg p-3 w-full"
        placeholder="Chapter"
        value={chapter}
        onChange={(e) =>
          setChapter(e.target.value)
        }
      />

      <button
        onClick={save}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Add Test
      </button>

    </div>
  );
}