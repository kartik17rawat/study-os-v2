"use client";

import { Task } from "@/types/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const taskId = task.id ?? task._id;

  return (
    <div className="rounded-xl border-l-4 border-blue-500 bg-white p-5 shadow-md">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={task.completed ?? false}
              onChange={() => onToggle(taskId)}
              className="h-5 w-5"
            />

            <h2
              className={`text-lg font-bold ${
                task.completed ? "text-gray-400 line-through" : ""
              }`}
            >
              {task.topic ?? task.title}
            </h2>
          </div>

          <p>
            📚 <b>{task.subject}</b>
          </p>

          <p>📖 {task.chapter}</p>

          {task.material && <p>📄 {task.material}</p>}

          {task.questionNumbers && <p>❓ {task.questionNumbers}</p>}

          {task.estimatedTime !== undefined && (
            <p>⏱ {task.estimatedTime} min</p>
          )}

          <p>⭐ {task.priority}</p>

          {task.notes && <p className="text-gray-600">📝 {task.notes}</p>}

          <p className="text-xs text-gray-400">
            📅 {task.date ?? task.dueDate}
          </p>
        </div>

        <button
          onClick={() => onDelete(taskId)}
          className="rounded-lg bg-red-500 px-3 py-2 text-white hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
