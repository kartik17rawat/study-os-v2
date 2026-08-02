"use client";

import { useEffect, useState } from "react";
import { Task } from "../types/task";

const STORAGE_KEY = "study-os-tasks";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(
    date: string,
    subject: "Physics" | "Chemistry" | "Maths",
    chapter: string,
    topic: string,
    material: string,
    questionNumbers: string,
    priority: "High" | "Medium" | "Low",
    estimatedTime: number,
    notes: string
  ) {
    const task: Task = {
      id: crypto.randomUUID(),
      date,
      subject,
      chapter,
      topic,
      material,
      questionNumbers,
      priority,
      estimatedTime,
      actualTime: 0,
      completed: false,
      notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTasks((prev) => [...prev, task]);
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
  };
}