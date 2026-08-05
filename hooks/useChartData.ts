"use client";

import { useMemo } from "react";
import { useTasks } from "@/hooks/useTasks";

export function useChartData() {
  const { tasks } = useTasks();

  return useMemo(() => {
    const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const weeklyHours = weekDays.map((day) => ({
      day,
      hours: 0,
    }));

    const productivity = weekDays.map((day) => ({
      day,
      productivity: 0,
    }));

    const completed = tasks.filter(
      (task) => task.status === "Completed"
    ).length;

    const completion =
      tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

    productivity.forEach((item) => {
      item.productivity = completion;
    });

    tasks.forEach((task) => {
      const date = new Date(task.dueDate);

      const index = (date.getDay() + 6) % 7;

      weeklyHours[index].hours += (task.estimatedTime ?? 0) / 60;
    });

    return {
      weeklyHours,
      productivity,
    };
  }, [tasks]);
}
