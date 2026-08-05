"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";

import { useAuth } from "@/context/AuthContext";
import { taskService, TaskPayload } from "@/services/taskService";
import { Task } from "@/types/task";

interface TaskContextType {
  tasks: Task[];
  loading: boolean;

  refreshTasks: () => Promise<void>;

  addTask: (task: TaskPayload) => Promise<void>;

  updateTask: (id: string, task: Partial<TaskPayload>) => Promise<void>;

  deleteTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const { token } = useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);

  const [loading, setLoading] = useState(true);

  const refreshTasks = useCallback(async () => {
    if (!token) {
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const data = await taskService.getTasks();

      setTasks(data);
    } catch (error) {
      console.error("Fetch Tasks Error:", error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  async function addTask(task: TaskPayload) {
    try {
      await taskService.createTask(task);

      await refreshTasks();
    } catch (error) {
      console.error("Create Task Error:", error);
    }
  }

  async function updateTask(id: string, task: Partial<TaskPayload>) {
    try {
      await taskService.updateTask(id, task);

      await refreshTasks();
    } catch (error) {
      console.error("Update Task Error:", error);
    }
  }

  async function deleteTask(id: string) {
    try {
      await taskService.deleteTask(id);

      await refreshTasks();
    } catch (error) {
      console.error("Delete Task Error:", error);
    }
  }

  useEffect(() => {
    refreshTasks();
  }, [refreshTasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        refreshTasks,
        addTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTask() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTask must be used inside TaskProvider");
  }

  return context;
}
