export interface StudyReport {
  date: string;

  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;

  totalTests: number;
  completedTests: number;

  totalRevisions: number;
  completedRevisions: number;

  studyMinutes: number;

  productivity: number;

  studyStreak: number;

  strongestSubject: string;
  weakestSubject: string;
}
