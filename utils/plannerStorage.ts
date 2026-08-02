import { PlannerTask } from "@/types/planner";

const KEY =
  "study-os-planner";

export function loadPlanner() {

  if (
    typeof window ===
    "undefined"
  )
    return [];

  const data =
    localStorage.getItem(KEY);

  if (!data)
    return [];

  try {

    return JSON.parse(
      data
    ) as PlannerTask[];

  } catch {

    return [];

  }

}

export function savePlanner(

  tasks: PlannerTask[]

) {

  if (
    typeof window ===
    "undefined"
  )
    return;

  localStorage.setItem(

    KEY,

    JSON.stringify(tasks)

  );

}