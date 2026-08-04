"use client";

import { useState } from "react";

import { Task } from "@/types/task";
import { TaskPayload } from "@/services/taskService";

import EditTaskModal from "./EditTaskModal";

interface TaskCardProps {
  task: Task;

  updateTask: (
    id: string,
    task: Partial<TaskPayload>
  ) => Promise<void>;

  deleteTask: (
    id: string
  ) => Promise<void>;
}

export default function TaskCard({
  task,
  updateTask,
  deleteTask,
}: TaskCardProps) {

  const [isEditing, setIsEditing] =
    useState(false);

  const priorityColor = {
    High: "bg-red-500",
    Medium: "bg-yellow-500",
    Low: "bg-green-500",
  };

  const statusColor = {
    Pending: "bg-orange-500",
    Completed: "bg-green-600",
  };

  async function handleDelete() {
    if (
      !window.confirm(
        "Delete this task?"
      )
    )
      return;

    await deleteTask(task._id);
  }

  async function handleToggle() {
    await updateTask(task._id, {
      status:
        task.status === "Pending"
          ? "Completed"
          : "Pending",
    });
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition">

        <div className="flex justify-between items-start">

          <div>
            <h2 className="text-xl font-bold">
              {task.title}
            </h2>

            <p className="text-gray-500">
              {task.subject}
            </p>
          </div>

          <span
            className={`text-white px-3 py-1 rounded-full ${priorityColor[task.priority]}`}
          >
            {task.priority}
          </span>

        </div>

        <div className="mt-4 space-y-2">

          <p>
            <strong>
              📖 Chapter:
            </strong>{" "}
            {task.chapter}
          </p>

          <p>
            <strong>
              📅 Due:
            </strong>{" "}
            {new Date(
              task.dueDate
            ).toLocaleDateString()}
          </p>

          <span
            className={`inline-block text-white px-3 py-1 rounded-full ${statusColor[task.status]}`}
          >
            {task.status}
          </span>

        </div>

        <div className="flex gap-3 mt-5">

          <button
            onClick={() =>
              setIsEditing(true)
            }
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={
              handleToggle
            }
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            {task.status ===
            "Pending"
              ? "Complete"
              : "Undo"}
          </button>

          <button
            onClick={
              handleDelete
            }
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>

        </div>

      </div>

      {isEditing && (
        <EditTaskModal
          task={task}
          onSave={updateTask}
          onClose={() =>
            setIsEditing(false)
          }
        />
      )}
    </>
  );
}