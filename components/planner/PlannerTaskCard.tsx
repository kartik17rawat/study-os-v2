"use client";

import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import { PlannerTask } from "@/types/planner";

interface Props {
  task: PlannerTask;
  onToggle: (task: PlannerTask) => void;
  onDelete: (id: string) => void;
  onEdit: (task: PlannerTask) => void;
}

export default function PlannerTaskCard({
  task,
  onToggle,
  onDelete,
  onEdit,
}: Props) {
  const priority = {
    High: {
      color: "bg-red-100 text-red-700 border-red-200",
      icon: "🔴",
    },
    Medium: {
      color: "bg-yellow-100 text-yellow-700 border-yellow-200",
      icon: "🟡",
    },
    Low: {
      color: "bg-green-100 text-green-700 border-green-200",
      icon: "🟢",
    },
  };

  const subjectIcon = {
    Physics: "⚛️",
    Chemistry: "🧪",
    Maths: "📐",
  };

  return (
    <Card className="border rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className="text-5xl">{subjectIcon[task.subject]}</div>

          <div>
            <h2 className="text-2xl font-bold">{task.task}</h2>

            <p className="text-gray-500 mt-1">{task.subject}</p>

            <div className="mt-4 space-y-2">
              <p className="flex items-center gap-2 text-gray-700">
                📖
                <span>{task.chapter}</span>
              </p>

              {task.topic && (
                <p className="flex items-center gap-2 text-gray-700">
                  📝
                  <span>{task.topic}</span>
                </p>
              )}

              <p className="flex items-center gap-2 text-gray-700">
                📅
                <span>{task.date}</span>
              </p>

              <p className="flex items-center gap-2 text-gray-700">
                ⏱<span>{task.estimatedMinutes} min</span>
              </p>
            </div>
          </div>
        </div>

        <div className="text-right space-y-3">
          <span
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold ${priority[task.priority].color}`}
          >
            {priority[task.priority].icon}
            {task.priority}
          </span>

          <div>
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                task.completed
                  ? "bg-green-100 text-green-700"
                  : "bg-orange-100 text-orange-700"
              }`}
            >
              {task.completed ? "Completed" : "Pending"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Progress</span>

          <span>{task.completed ? "100%" : "0%"}</span>
        </div>

        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              task.completed
                ? "bg-gradient-to-r from-green-500 to-emerald-600 w-full"
                : "bg-gradient-to-r from-blue-500 to-indigo-600 w-1/12"
            }`}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button variant="success" onClick={() => onToggle(task)}>
          {task.completed ? "↩ Undo" : "✓ Done"}
        </Button>

        <Button variant="secondary" onClick={() => onEdit(task)}>
          ✏ Edit
        </Button>

        <Button variant="danger" onClick={() => onDelete(task.id)}>
          🗑 Delete
        </Button>
      </div>
    </Card>
  );
}
