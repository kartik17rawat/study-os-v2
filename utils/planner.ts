import { PlannerTask } from "@/types/planner";

export function calculatePlannerStats(
  tasks: PlannerTask[]
) {

  const total =
    tasks.length;

  const completed =
    tasks.filter(
      task => task.completed
    ).length;

  const pending =
    total - completed;

  const completion =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  return {

    total,

    completed,

    pending,

    completion,

  };

}