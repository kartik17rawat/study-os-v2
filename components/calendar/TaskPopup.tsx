"use client";

import { Task } from "@/types/task";

interface TaskPopupProps {
  tasks: Task[];
  onClose: () => void;
}

export default function TaskPopup({
  tasks,
  onClose,
}: TaskPopupProps) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-[450px]">

        <h2 className="text-2xl font-bold mb-4">
          Tasks
        </h2>

        {tasks.length === 0 ? (
          <p>No tasks for this day.</p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task._id}
                className="border rounded-lg p-3"
              >
                <h3 className="font-semibold">
                  {task.title}
                </h3>

                <p className="text-gray-500">
                  {task.subject}
                </p>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg w-full"
        >
          Close
        </button>

      </div>
    </div>
  );
}