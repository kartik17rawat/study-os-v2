"use client";

import { useMemo, useState } from "react";

import { useTasks } from "@/hooks/useTasks";
import {
  taskToPlannerTask,
  plannerTaskToTaskPayload,
} from "@/utils/taskAdapter";

import { PlannerFilter, PlannerTask } from "@/types/planner";

import { calculatePlannerStats } from "@/utils/planner";

export function usePlannerShared() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();

  const [filter, setFilter] = useState<PlannerFilter>({
    search: "",
    subject: "",
    priority: "",
    status: "",
  });

  const plannerTasks = useMemo(() => tasks.map(taskToPlannerTask), [tasks]);

  const filteredTasks = useMemo(() => {
    return plannerTasks.filter((task) => {
      if (
        filter.search &&
        !task.task.toLowerCase().includes(filter.search.toLowerCase())
      )
        return false;

      if (filter.subject && task.subject !== filter.subject) return false;

      if (filter.priority && task.priority !== filter.priority) return false;

      if (filter.status && task.status !== filter.status) return false;

      return true;
    });
  }, [plannerTasks, filter]);

  const stats = useMemo(() => {
    const base = calculatePlannerStats(plannerTasks);

    const highPriority = plannerTasks.filter(
      (task) => task.priority === "High"
    ).length;

    const estimatedMinutes = plannerTasks.reduce(
      (total, task) => total + task.estimatedMinutes,
      0
    );

    return {
      ...base,
      highPriority,
      estimatedMinutes,
    };
  }, [plannerTasks]);

  async function addPlannerTask(task: PlannerTask) {
    await addTask(plannerTaskToTaskPayload(task));
  }

  async function editPlannerTask(task: PlannerTask) {
    await updateTask(task.id, plannerTaskToTaskPayload(task));
  }

  async function toggleTask(task: PlannerTask) {
    await updateTask(task.id, {
      status: task.status === "Completed" ? "Pending" : "Completed",
    });
  }

  return {
    filteredTasks,
    stats,
    filter,
    setFilter,

    addTask: addPlannerTask,

    editTask: editPlannerTask,

    deleteTask,

    toggleTask,
  };
}
