"use client";

import { Task } from "@/types/task";

interface TodayTasksProps {
  tasks: Task[];
}

export default function TodayTasks({
  tasks,
}: TodayTasksProps) {
  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold">
          📅 Today's Tasks
        </h2>

        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
          {tasks.length}
        </span>

      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-10">

          <p className="text-gray-500">
            No tasks scheduled for today.
          </p>

        </div>
      ) : (
        <div className="space-y-4">

          {tasks.map((task) => (

            <div
              key={task._id}
              className="flex justify-between items-center border rounded-lg p-4 hover:bg-gray-50 transition"
            >

              <div>

                <h3 className="font-semibold text-lg">
                  {task.title}
                </h3>

                <p className="text-gray-500">
                  {task.subject}
                </p>

              </div>

              <div className="text-right">

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    task.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {task.status}
                </span>

                <div className="mt-2">

                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      task.priority === "High"
                        ? "bg-red-100 text-red-700"
                        : task.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {task.priority}
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}