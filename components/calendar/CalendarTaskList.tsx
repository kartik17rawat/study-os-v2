"use client";

import { Task } from "@/types/task";

interface Props {
  tasks: Task[];
  selectedDate: Date | null;
}

export default function CalendarTaskList({ tasks, selectedDate }: Props) {
  const selectedDateString = selectedDate
    ? selectedDate.toISOString().split("T")[0]
    : "";

  const selectedTasks = tasks.filter(
    (task) => task.dueDate.split("T")[0] === selectedDateString
  );

  return (
    <div className="bg-white rounded-xl border shadow p-5">
      <h2 className="text-xl font-bold mb-4">
        Tasks on {selectedDateString || "No Date Selected"}
      </h2>

      {selectedTasks.length === 0 ? (
        <p className="text-gray-500">No tasks scheduled.</p>
      ) : (
        <div className="space-y-3">
          {selectedTasks.map((task) => (
            <div key={task._id} className="border rounded-lg p-3">
              <h3 className="font-semibold">{task.title}</h3>

              <p className="text-sm text-gray-500">{task.subject}</p>

              <p className="text-sm">{task.chapter}</p>

              <span
                className={`inline-block mt-2 px-2 py-1 rounded text-white ${
                  task.status === "Completed" ? "bg-green-600" : "bg-orange-500"
                }`}
              >
                {task.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
