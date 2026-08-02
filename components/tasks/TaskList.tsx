"use client";

import { Task } from "@/types/task";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-10 text-center">
        <h2 className="text-2xl font-bold">
          📚 No Tasks Yet
        </h2>

        <p className="text-gray-500 mt-2">
          Add your first study task.
        </p>
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  const todayTasks = tasks.filter(
    (task) => task.date === today
  );

  const futureTasks = tasks.filter(
    (task) => task.date > today
  );

  const historyTasks = tasks.filter(
    (task) => task.date < today
  );

  return (
    <div className="space-y-8">

      <section>
        <h2 className="text-xl font-bold mb-3">
          📅 Today's Tasks
        </h2>

        <div className="space-y-3">
          {todayTasks.length === 0 ? (
            <p className="text-gray-500">
              No tasks for today.
            </p>
          ) : (
            todayTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">
          🚀 Future Tasks
        </h2>

        <div className="space-y-3">
          {futureTasks.length === 0 ? (
            <p className="text-gray-500">
              No future tasks.
            </p>
          ) : (
            futureTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">
          📚 History
        </h2>

        <div className="space-y-3">
          {historyTasks.length === 0 ? (
            <p className="text-gray-500">
              No history available.
            </p>
          ) : (
            historyTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </section>

    </div>
  );
}