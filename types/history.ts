export interface HistoryRecord {
  id: string;
  date: string;
  tasksCompleted: number;
  revisionsCompleted: number;
  testsCompleted: number;
  studyHours: number;
  productivity: number;
  notes: string;
}

export interface HistoryStats {
  totalDays: number;
  averageHours: number;
  averageProductivity: number;
}