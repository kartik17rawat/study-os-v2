export interface DailyReport {
  id: string;
  date: string;
  totalTasks: number;
  completedTasks: number;
  studyMinutes: number;
  productivity: number;
  notes: string;
}

export interface WeeklyReport {
  week: string;
  studyHours: number;
  productivity: number;
}

export interface MonthlyReport {
  month: string;
  studyHours: number;
  productivity: number;
}
