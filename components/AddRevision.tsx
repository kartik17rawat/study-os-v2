"use client";

import { useState } from "react";
import { Revision } from "@/types/revision";

interface AddRevisionProps {
  onAdd: (revision: Revision) => void;
}

function addDays(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

export default function AddRevision({
  onAdd,
}: AddRevisionProps) {
  const [subject, setSubject] = useState("Physics");
  const [chapter, setChapter] = useState("");

  function handleAdd() {
    if (!chapter.trim()) return;

    const today = new Date();

    const revision: Revision = {
      id: crypto.randomUUID(),
      subject,
      chapter,
      completedDate: addDays(today, 0),
      revision1: addDays(today, 1),
      revision3: addDays(today, 3),
      revision7: addDays(today, 7),
      revision15: addDays(today, 15),
      revision30: addDays(today, 30),
      completed: false,
    };

    onAdd(revision);

    setChapter("");
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-4">

      <h2 className="text-2xl font-bold">
        ➕ Add Completed Chapter
      </h2>

      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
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
        className="w-full bg-blue-600 text-white rounded-lg py-3 font-bold"
      >
        Generate Revision Plan
      </button>

    </div>
  );
}