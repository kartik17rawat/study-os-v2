"use client";

import { useState } from "react";
import { Task } from "@/types/task";
import { TaskPayload } from "@/services/taskService";

interface Props {
  task: Task;
  onSave: (
    id: string,
    data: Partial<TaskPayload>
  ) => Promise<void>;
  onClose: () => void;
}

export default function EditTaskModal({
  task,
  onSave,
  onClose,
}: Props) {
  const [title, setTitle] = useState(task.title);

  const [subject, setSubject] = useState<
    "Physics" | "Chemistry" | "Maths"
  >(
    task.subject as
      | "Physics"
      | "Chemistry"
      | "Maths"
  );

  const [chapter, setChapter] = useState(task.chapter);

  const [priority, setPriority] = useState<
    "Low" | "Medium" | "High"
  >(task.priority);

  const [dueDate, setDueDate] = useState(
    task.dueDate.split("T")[0]
  );

  async function handleSave() {
    await onSave(task._id, {
      title,
      subject,
      chapter,
      priority,
      dueDate,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-[500px] space-y-4">

        <h2 className="text-2xl font-bold">
          ✏️ Edit Task
        </h2>

        <input
          type="text"
          className="border rounded-lg p-3 w-full"
          placeholder="Task Title"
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
          <option value="Physics">
            Physics
          </option>

          <option value="Chemistry">
            Chemistry
          </option>

          <option value="Maths">
            Maths
          </option>
        </select>

        <input
          type="text"
          className="border rounded-lg p-3 w-full"
          placeholder="Chapter"
          value={chapter}
          onChange={(e) =>
            setChapter(e.target.value)
          }
        />

        <select
          className="border rounded-lg p-3 w-full"
          value={priority}
          onChange={(e) =>
            setPriority(
              e.target.value as
                | "Low"
                | "Medium"
                | "High"
            )
          }
        >
          <option value="High">
            High
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="Low">
            Low
          </option>
        </select>

        <input
          type="date"
          className="border rounded-lg p-3 w-full"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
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