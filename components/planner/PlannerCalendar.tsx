"use client";

import { PlannerTask } from "@/types/planner";

interface Props {
  tasks: PlannerTask[];
}

export default function PlannerCalendar({
  tasks,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-6">
        Planner Calendar
      </h2>

      <div className="space-y-3">

        {tasks.length === 0 ? (
          <p>No Tasks</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="border rounded-lg p-4"
            >
              <div className="font-semibold">
                {task.title}
              </div>

              <div className="text-gray-500">
                {task.dueDate}
              </div>
            </div>
          ))
        )}

      </div>

    </div>
  );
}