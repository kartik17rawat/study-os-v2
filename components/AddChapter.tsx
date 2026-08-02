"use client";

import { useState } from "react";
import { Chapter } from "@/types/chapter";

interface AddChapterProps {
  onAdd: (chapter: Chapter) => void;
}

export default function AddChapter({
  onAdd,
}: AddChapterProps) {
  const [subject, setSubject] = useState<
    "Physics" | "Chemistry" | "Maths"
  >("Physics");

  const [chapter, setChapter] = useState("");

  function handleAdd() {
    if (!chapter.trim()) return;

    const data: Chapter = {
      id: crypto.randomUUID(),
      subject,
      chapter,
      status: "Not Started",
      completion: 0,
      questionsSolved: 0,
      questionsTarget: 0,
      revisionCount: 0,
      lastRevision: "",
      notes: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onAdd(data);

    setChapter("");
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-4">

      <h2 className="text-2xl font-bold">
        ➕ Add Chapter
      </h2>

      <select
        value={subject}
        onChange={(e) =>
          setSubject(
            e.target.value as
              | "Physics"
              | "Chemistry"
              | "Maths"
          )
        }
        className="w-full border rounded-lg p-3"
      >
        <option>Physics</option>
        <option>Chemistry</option>
        <option>Maths</option>
      </select>

      <input
        value={chapter}
        onChange={(e) => setChapter(e.target.value)}
        placeholder="Chapter Name"
        className="w-full border rounded-lg p-3"
      />

      <button
        onClick={handleAdd}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold"
      >
        Add Chapter
      </button>

    </div>
  );
}