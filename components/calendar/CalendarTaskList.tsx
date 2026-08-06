"use client";

import { Task } from "@/types/task";

interface Props {
  tasks: Task[];
  selectedDate: Date | null;
}

export default function CalendarTaskList({ tasks, selectedDate }: Props) {
  const selectedDateString = selectedDate
    ? `${selectedDate.getFullYear()}-${String(
        selectedDate.getMonth() + 1
      ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`
    : "";

  const selectedTasks = tasks.filter(
    (task) => task.dueDate.split("T")[0] === selectedDateString
  );

  return (
    <div className="rounded-xl border bg-white p-5 shadow">
      <h2 className="mb-4 text-xl font-bold">
        Tasks on {selectedDateString || "No Date Selected"}
      </h2>

      {selectedTasks.length === 0 ? (
        <p className="text-gray-500">No tasks scheduled.</p>
      ) : (
        <div className="space-y-3">
          {selectedTasks.map((task) => (
            <div key={task._id} className="rounded-lg border p-3">
              <h3 className="font-semibold">{task.title}</h3>

              <p className="text-sm text-gray-500">{task.subject}</p>

              <p className="text-sm">{task.chapter}</p>

              <span
                className={`mt-2 inline-block rounded px-2 py-1 text-white ${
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
