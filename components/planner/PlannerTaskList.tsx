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
        title="No Tasks"
        description="Create your first planner task."
      />
    );
  }

  const groupedTasks = {
    Physics: tasks.filter((task) => task.subject === "Physics"),
    Chemistry: tasks.filter((task) => task.subject === "Chemistry"),
    Maths: tasks.filter((task) => task.subject === "Maths"),
  };

  const sections = [
    {
      key: "Physics",
      title: "⚛️ Physics",
      color: "from-blue-500 to-indigo-600 border-blue-200",
      tasks: groupedTasks.Physics,
    },
    {
      key: "Chemistry",
      title: "🧪 Chemistry",
      color: "from-green-500 to-emerald-600 border-green-200",
      tasks: groupedTasks.Chemistry,
    },
    {
      key: "Maths",
      title: "📐 Mathematics",
      color: "from-red-500 to-pink-600 border-red-200",
      tasks: groupedTasks.Maths,
    },
  ];

  return (
    <div className="space-y-10">
      {sections.map((section) => {
        if (section.tasks.length === 0) return null;

        const completed = section.tasks.filter((task) => task.completed).length;

        return (
          <div key={section.key}>
            {/* Subject Header */}

            <div
              className={`bg-gradient-to-r ${section.color} text-white rounded-2xl px-6 py-4 shadow-lg`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">{section.title}</h2>

                  <p className="text-white/80 text-sm mt-1">
                    {section.tasks.length} Tasks
                  </p>
                </div>

                <div className="text-right">
                  <div className="text-3xl font-bold">
                    {completed}/{section.tasks.length}
                  </div>

                  <p className="text-white/80 text-sm">Completed</p>
                </div>
              </div>
            </div>

            {/* Task Cards */}

            <div className="mt-5 space-y-5">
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
