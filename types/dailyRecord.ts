export interface DailyRecord {
  id: string;

  date: string;

  totalTasks: number;

  completedTasks: number;

  pendingTasks: number;

  completionPercentage: number;

  plannedMinutes: number;

  actualMinutes: number;

  tasksCompleted: string[];

  tasksPending: string[];

  mood: string;

  reflection: string;

  tomorrowPlan: string;

  createdAt: string;

  updatedAt: string;
}
