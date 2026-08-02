"use client";

import { Task } from "@/types/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({
  task,
  onToggle,
  onDelete,
}: TaskItemProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-blue-500">

      <div className="flex justify-between items-start">

        <div className="space-y-1">

          <div className="flex items-center gap-3">

            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              className="w-5 h-5"
            />

            <h2
              className={`text-lg font-bold ${
                task.completed
                  ? "line-through text-gray-400"
                  : ""
              }`}
            >
              {task.topic}
            </h2>

          </div>

          <p>
            📚 <b>{task.subject}</b>
          </p>

          <p>
            📖 {task.chapter}
          </p>

          <p>
            📄 {task.material}
          </p>

          <p>
            ❓ {task.questionNumbers}
          </p>

          <p>
            ⏱ {task.estimatedTime} min
          </p>

          <p>
            ⭐ {task.priority}
          </p>

          {task.notes && (
            <p className="text-gray-600">
              📝 {task.notes}
            </p>
          )}

          <p className="text-xs text-gray-400">
            📅 {task.date}
          </p>

        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600"
        >
          Delete
        </button>

      </div>

    </div>
  );
}