"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

import { useTasks } from "@/hooks/useTasks";

import TaskCard from "@/components/tasks/TaskCard";
import AddTaskModal from "./AddTaskModal";

export default function DayPlanner() {
  const params = useParams();

  const date = params.date as string;

  const [showAddModal, setShowAddModal] = useState(false);

  const { tasks, loading, addTask, updateTask, deleteTask } = useTasks();

  const dayTasks = tasks.filter((task) => task.dueDate.split("T")[0] === date);

  const completed = dayTasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = dayTasks.length - completed;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96 text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}

      <div className="bg-white rounded-xl shadow p-6">
        <h1 className="text-4xl font-bold">📅 {date}</h1>

        <p className="text-gray-500 mt-2">{dayTasks.length} Total Tasks</p>
      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-3 gap-5">
        <div className="bg-blue-100 rounded-xl p-5">
          <h2 className="text-lg font-bold">Total</h2>

          <p className="text-3xl mt-3">{dayTasks.length}</p>
        </div>

        <div className="bg-green-100 rounded-xl p-5">
          <h2 className="text-lg font-bold">Completed</h2>

          <p className="text-3xl mt-3">{completed}</p>
        </div>

        <div className="bg-orange-100 rounded-xl p-5">
          <h2 className="text-lg font-bold">Pending</h2>

          <p className="text-3xl mt-3">{pending}</p>
        </div>
      </div>

      {/* Add Button */}

      <div className="flex justify-end">
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
        >
          ➕ Add Task
        </button>
      </div>

      {/* Add Task Modal */}

      {showAddModal && (
        <AddTaskModal
          date={date}
          onSave={async (task) => {
            await addTask(task);
          }}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {/* Tasks */}

      {dayTasks.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h2 className="text-2xl font-bold">No Tasks</h2>

          <p className="text-gray-500 mt-3">No tasks scheduled for this day.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {dayTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              updateTask={updateTask}
              deleteTask={deleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
}
