"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { taskService, TaskPayload } from "@/services/taskService";
import { Task } from "@/types/task";

export function useTasks() {
  const { token } = useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchTasks() {
    if (!token) {
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (error) {
      console.error("Fetch Tasks Error:", error);
    } finally {
      setLoading(false);
    }
  }

  async function createTask(task: TaskPayload) {
    try {
      await taskService.createTask(task);
      await fetchTasks();
    } catch (error) {
      console.error("Create Task Error:", error);
    }
  }

  async function deleteTask(id: string) {
    try {
      await taskService.deleteTask(id);
      await fetchTasks();
    } catch (error) {
      console.error("Delete Task Error:", error);
    }
  }

  async function updateTask(
    id: string,
    task: Partial<TaskPayload>
  ) {
    try {
      await taskService.updateTask(id, task);
      await fetchTasks();
    } catch (error) {
      console.error("Update Task Error:", error);
    }
  }

  useEffect(() => {
    if (token) {
      fetchTasks();
    }
  }, [token]);

  return {
    tasks,
    loading,
    fetchTasks,
    createTask,
    deleteTask,
    updateTask,
  };
}