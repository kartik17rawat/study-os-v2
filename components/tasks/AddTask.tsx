"use client";

import { useState } from "react";

interface AddTaskProps {
  onAdd: (
    date: string,
    subject: "Physics" | "Chemistry" | "Maths",
    chapter: string,
    topic: string,
    material: string,
    questionNumbers: string,
    priority: "High" | "Medium" | "Low",
    estimatedTime: number,
    notes: string
  ) => void;
}

export default function AddTask({ onAdd }: AddTaskProps) {
  const today = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState(today);
  const [subject, setSubject] = useState<
    "Physics" | "Chemistry" | "Maths"
  >("Physics");
  const [chapter, setChapter] = useState("");
  const [topic, setTopic] = useState("");
  const [material, setMaterial] = useState("");
  const [questionNumbers, setQuestionNumbers] = useState("");
  const [priority, setPriority] = useState<
    "High" | "Medium" | "Low"
  >("Medium");
  const [estimatedTime, setEstimatedTime] = useState(60);
  const [notes, setNotes] = useState("");

  function submit() {
    if (!chapter.trim() || !topic.trim()) return;

    onAdd(
      date,
      subject,
      chapter,
      topic,
      material,
      questionNumbers,
      priority,
      estimatedTime,
      notes
    );

    setChapter("");
    setTopic("");
    setMaterial("");
    setQuestionNumbers("");
    setEstimatedTime(60);
    setNotes("");
    setPriority("Medium");
  }

  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-3">

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-3 rounded w-full"
      />

      <select
        value={subject}
        onChange={(e) =>
          setSubject(e.target.value as any)
        }
        className="border p-3 rounded w-full"
      >
        <option>Physics</option>
        <option>Chemistry</option>
        <option>Maths</option>
      </select>

      <input
        placeholder="Chapter"
        value={chapter}
        onChange={(e) => setChapter(e.target.value)}
        className="border p-3 rounded w-full"
      />

      <input
        placeholder="Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        className="border p-3 rounded w-full"
      />

      <input
        placeholder="Material (Allen / NCERT)"
        value={material}
        onChange={(e) => setMaterial(e.target.value)}
        className="border p-3 rounded w-full"
      />

      <input
        placeholder="Question Numbers"
        value={questionNumbers}
        onChange={(e) => setQuestionNumbers(e.target.value)}
        className="border p-3 rounded w-full"
      />

      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value as any)
        }
        className="border p-3 rounded w-full"
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="number"
        placeholder="Estimated Time (minutes)"
        value={estimatedTime}
        onChange={(e) =>
          setEstimatedTime(Number(e.target.value))
        }
        className="border p-3 rounded w-full"
      />

      <textarea
        placeholder="Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="border p-3 rounded w-full"
      />

      <button
        onClick={submit}
        className="bg-blue-600 text-white w-full p-3 rounded"
      >
        Add Task
      </button>

    </div>
  );
}