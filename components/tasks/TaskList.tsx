"use client";

import { Task } from "@/types/task";
import { TaskPayload } from "@/services/taskService";
import TaskCard from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  updateTask: (
    id: string,
    task: Partial<TaskPayload>
  ) => Promise<void>;
  deleteTask: (
    id: string
  ) => Promise<void>;
}

export default function TaskList({
  tasks,
  loading,
  updateTask,
  deleteTask,
}: TaskListProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center">
        <h2 className="text-xl font-bold">
          Loading Tasks...
        </h2>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center">
        <h2 className="text-2xl font-bold">
          📚 No Tasks Found
        </h2>

        <p className="text-gray-500 mt-2">
          Add your first study task.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}