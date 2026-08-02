export interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;

  totalRevisions: number;
  completedRevisions: number;

  totalTests: number;
  averageTestScore: number;

  totalChapters: number;
  completedChapters: number;

  studyHours: number;
  streak: number;

  productivity: number;
}

export interface SubjectProgress {

  subject:
    | "Physics"
    | "Chemistry"
    | "Mathematics";

  completed: number;

  total: number;

}

export interface DashboardCard {

  title: string;

  value: string | number;

  icon: string;

  color: string;

}