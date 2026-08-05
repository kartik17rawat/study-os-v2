export interface AnalyticsStats {
  totalStudyHours: number;
  averageStudyHours: number;
  tasksCompleted: number;
  revisionsCompleted: number;
  testsCompleted: number;
  averageScore: number;
  productivity: number;
}

export interface SubjectAnalytics {
  subject: string;
  hours: number;
  completed: number;
}

export interface WeeklyStudy {
  day: string;
  hours: number;
}

export interface MonthlyStudy {
  month: string;
  hours: number;
}
export interface WeeklyAnalytics {
  labels: string[];
  studyHours: number[];
  completedTasks: number[];
}
