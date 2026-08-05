"use client";

import { useMemo } from "react";
import { useTasks } from "@/hooks/useTasks";

export function useAnalytics() {
  const { tasks } = useTasks();

  return useMemo(() => {
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
      (task) => task.status === "Completed"
    ).length;

    const pendingTasks = totalTasks - completedTasks;

    const highPriority = tasks.filter(
      (task) => task.priority === "High"
    ).length;

    const studyMinutes = tasks.reduce(
      (sum, task) => sum + (task.estimatedTime ?? 0),
      0
    );

    const completion =
      totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    const physics = tasks.filter((task) => task.subject === "Physics").length;

    const chemistry = tasks.filter(
      (task) => task.subject === "Chemistry"
    ).length;

    const maths = tasks.filter((task) => task.subject === "Maths").length;

    return {
      tasks,

      totalTasks,

      completedTasks,

      pendingTasks,

      completion,

      highPriority,

      studyMinutes,

      physics,

      chemistry,

      maths,
    };
  }, [tasks]);
}
