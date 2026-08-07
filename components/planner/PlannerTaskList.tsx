"use client";

import EmptyState from "@/components/common/EmptyState";
import PlannerTaskCard from "./PlannerTaskCard";

import { PlannerTask } from "@/types/planner";

interface Props {
  tasks: PlannerTask[];
  onToggle: (task: PlannerTask) => void;
  onDelete: (id: string) => void;
  onEdit: (task: PlannerTask) => void;
}

export default function PlannerTaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit,
}: Props) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        title="No Planner Tasks"
        description="Create your first study task."
      />
    );
  }

  const sections = [
    {
      key: "Physics",
      title: "⚛️ Physics",
      color: "from-blue-500 to-indigo-600",
      tasks: tasks.filter((t) => t.subject === "Physics"),
    },
    {
      key: "Chemistry",
      title: "🧪 Chemistry",
      color: "from-green-500 to-emerald-600",
      tasks: tasks.filter((t) => t.subject === "Chemistry"),
    },
    {
      key: "Maths",
      title: "📐 Mathematics",
      color: "from-red-500 to-pink-600",
      tasks: tasks.filter((t) => t.subject === "Maths"),
    },
  ];

  return (
    <div className="space-y-8">
      {sections.map((section) => {
        if (section.tasks.length === 0) return null;

        const completed = section.tasks.filter((task) => task.completed).length;

        return (
          <div key={section.key}>
            <div
              className={`rounded-3xl bg-gradient-to-r ${section.color} p-5 text-white shadow-lg`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold">{section.title}</h2>

                  <p className="mt-1 text-white/80">
                    {section.tasks.length} Tasks
                  </p>
                </div>

                <div className="rounded-2xl bg-white/20 px-5 py-3 text-center">
                  <div className="text-3xl font-bold">
                    {completed}/{section.tasks.length}
                  </div>

                  <p className="text-sm">Completed</p>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {section.tasks.map((task) => (
                <PlannerTaskCard
                  key={task.id}
                  task={task}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
