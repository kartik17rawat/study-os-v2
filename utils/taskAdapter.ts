import { Task } from "@/types/task";
import { PlannerTask } from "@/types/planner";
import { TaskPayload } from "@/services/taskService";

export function taskToPlannerTask(task: Task): PlannerTask {
  return {
    id: task._id,

    subject: task.subject,

    chapter: task.chapter,

    topic: task.topic ?? "",

    task: task.title,

    priority: task.priority,

    date: task.date ?? task.dueDate,

    estimatedMinutes: task.estimatedTime ?? 0,

    completed: task.completed ?? task.status === "Completed",

    status: task.status,

    notes: task.notes ?? "",

    createdAt: task.createdAt ?? new Date().toISOString(),

    updatedAt: task.updatedAt ?? new Date().toISOString(),
  };
}

export function plannerTaskToTaskPayload(task: PlannerTask): TaskPayload {
  return {
    title: task.task,

    subject: task.subject,

    chapter: task.chapter,

    priority: task.priority,

    status: task.status,

    dueDate: task.date,

    estimatedTime: task.estimatedMinutes,
  };
}
