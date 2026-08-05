"use client";

import { useTask } from "@/context/TaskContext";

export function useTasks() {
  return useTask();
}
