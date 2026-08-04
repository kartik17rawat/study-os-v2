"use client";

import { useState } from "react";
import { TaskPayload } from "@/services/taskService";

interface AddTaskProps {
  onAdd: (task: TaskPayload) => Promise<void>;
}

export default function AddTask({
  onAdd,
}: AddTaskProps) {
  const today = new Date().toISOString().split("T")[0];

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState<
    "Physics" | "Chemistry" | "Maths"
  >("Physics");

  const [chapter, setChapter] = useState("");

  const [priority, setPriority] = useState<
    "Low" | "Medium" | "High"
  >("Medium");

  const [dueDate, setDueDate] = useState(today);

  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!title.trim()) {
      alert("Please enter task title");
      return;
    }

    try {
      setLoading(true);

      await onAdd({
        title,
        subject,
        chapter,
        priority,
        status: "Pending",
        dueDate,
      });

      setTitle("");
      setSubject("Physics");
      setChapter("");
      setPriority("Medium");
      setDueDate(today);

      alert("Task Added Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to add task");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">

      <h2 className="text-2xl font-bold">
        ➕ Add Task
      </h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border rounded-lg p-3 w-full"
      />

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
        className="border rounded-lg p-3 w-full"
      >
        <option>Physics</option>
        <option>Chemistry</option>
        <option>Maths</option>
      </select>

      <input
        type="text"
        placeholder="Chapter"
        value={chapter}
        onChange={(e) =>
          setChapter(e.target.value)
        }
        className="border rounded-lg p-3 w-full"
      />

      <select
        value={priority}
        onChange={(e) =>
          setPriority(
            e.target.value as
              | "Low"
              | "Medium"
              | "High"
          )
        }
        className="border rounded-lg p-3 w-full"
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) =>
          setDueDate(e.target.value)
        }
        className="border rounded-lg p-3 w-full"
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg p-3 w-full"
      >
        {loading ? "Adding..." : "Add Task"}
      </button>

    </div>
  );
}