"use client";

import BoardCard from "./BoardCard";
import { PlannerTask } from "@/types/planner";

interface Props {
  title: string;
  color: string;
  tasks: PlannerTask[];

  onEdit: (task: PlannerTask) => void;
  onDelete: (id: string) => void;
  onToggle: (task: PlannerTask) => void;
}

export default function BoardColumn({
  title,
  color,
  tasks,
  onEdit,
  onDelete,
  onToggle,
}: Props) {
  return (
    <div className="bg-gray-50 rounded-3xl p-5 min-h-[650px]">
      {/* Header */}

      <div
        className={`rounded-2xl p-4 text-white bg-gradient-to-r ${color} shadow-lg`}
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">{title}</h2>

          <span className="bg-white/20 rounded-full px-3 py-1 text-sm font-semibold">
            {tasks.length}
          </span>
        </div>
      </div>

      {/* Cards */}

      <div className="mt-5 space-y-4">
        {tasks.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-gray-300 p-10 text-center text-gray-400">
            No Tasks
          </div>
        ) : (
          tasks.map((task) => (
            <BoardCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggle={onToggle}
            />
          ))
        )}
      </div>
    </div>
  );
}
