"use client";

import { PlannerTask } from "@/types/planner";

interface Props {
  task: PlannerTask;
  onEdit: (task: PlannerTask) => void;
  onDelete: (id: string) => void;
  onToggle: (task: PlannerTask) => void;
}

export default function BoardCard({ task, onEdit, onDelete, onToggle }: Props) {
  const priorityColor = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  const subjectIcon = {
    Physics: "⚛️",
    Chemistry: "🧪",
    Maths: "📐",
  };

  return (
    <div className="bg-white rounded-2xl border shadow-sm p-4 hover:shadow-lg transition-all">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{subjectIcon[task.subject]}</span>

          <div>
            <h3 className="font-bold">{task.task}</h3>

            <p className="text-sm text-gray-500">{task.chapter}</p>
          </div>
        </div>

        <span
          className={`px-2 py-1 rounded-full text-xs font-semibold ${
            priorityColor[task.priority]
          }`}
        >
          {task.priority}
        </span>
      </div>

      <div className="mt-4 flex justify-between text-sm text-gray-500">
        <span>📅 {task.date}</span>

        <span>⏱ {task.estimatedMinutes} min</span>
      </div>

      <div className="mt-5 flex gap-2">
        <button
          onClick={() => onToggle(task)}
          className="flex-1 rounded-lg bg-green-600 text-white py-2 hover:bg-green-700"
        >
          {task.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => onEdit(task)}
          className="rounded-lg bg-blue-600 text-white px-3 hover:bg-blue-700"
        >
          ✏️
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="rounded-lg bg-red-600 text-white px-3 hover:bg-red-700"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
