export type Subject =
  | "Physics"
  | "Chemistry"
  | "Maths";

export type Priority =
  | "High"
  | "Medium"
  | "Low";

export type TaskStatus =
  | "Pending"
  | "Completed";

export interface PlannerTask {

  id: string;

  subject: Subject;

  chapter: string;

  topic: string;

  task: string;

  priority: Priority;

  date: string;

  estimatedMinutes: number;

  completed: boolean;

  status: TaskStatus;

  notes: string;

  createdAt: string;

  updatedAt: string;

}

export interface PlannerFilter {

  search: string;

  subject: string;

  priority: string;

  status: string;

}

export interface PlannerStats {

  total: number;

  completed: number;

  pending: number;

  completion: number;

}