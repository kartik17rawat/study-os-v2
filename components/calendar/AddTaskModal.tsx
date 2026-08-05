"use client";

import { useState } from "react";

import { TaskPayload } from "@/services/taskService";

interface Props {
  date: string;
  onSave: (task: TaskPayload) => Promise<void>;
  onClose: () => void;
}

export default function AddTaskModal({ date, onSave, onClose }: Props) {
  const [title, setTitle] = useState("");

  const [subject, setSubject] = useState<"Physics" | "Chemistry" | "Maths">(
    "Physics"
  );

  const [chapter, setChapter] = useState("");

  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");

  async function handleSave() {
    if (!title.trim()) {
      alert("Please enter task title.");
      return;
    }

    await onSave({
      title,
      subject,
      chapter,
      priority,
      status: "Pending",
      dueDate: date,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-6 space-y-5">
        <h2 className="text-2xl font-bold">➕ Add Task</h2>

        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-xl p-3"
        />

        <select
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value as "Physics" | "Chemistry" | "Maths")
          }
          className="w-full border rounded-xl p-3"
        >
          <option value="Physics">Physics</option>

          <option value="Chemistry">Chemistry</option>

          <option value="Maths">Maths</option>
        </select>

        <input
          type="text"
          placeholder="Chapter"
          value={chapter}
          onChange={(e) => setChapter(e.target.value)}
          className="w-full border rounded-xl p-3"
        />

        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as "Low" | "Medium" | "High")
          }
          className="w-full border rounded-xl p-3"
        >
          <option value="High">High</option>

          <option value="Medium">Medium</option>

          <option value="Low">Low</option>
        </select>

        <input
          type="date"
          value={date}
          disabled
          className="w-full border rounded-xl p-3 bg-gray-100"
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2 border rounded-xl">
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
          >
            Save Task
          </button>
        </div>
      </div>
    </div>
  );
}
