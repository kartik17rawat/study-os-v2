"use client";

import { useEffect, useState } from "react";
import { taskService, TaskPayload } from "@/services/taskService";

export interface Task extends TaskPayload {
  _id: string;
  userId?: string;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchTasks() {
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function createTask(task: TaskPayload) {
    try {
      await taskService.createTask(task);
      await fetchTasks();
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    loading,
    fetchTasks,
    createTask,
  };
}