export type TestSubject =
  | "Physics"
  | "Chemistry"
  | "Maths";

export type TestType =
  | "Chapter Test"
  | "Mock Test"
  | "Part Test"
  | "Full Test";

export interface Test {

  id: string;

  title: string;

  subject: TestSubject;

  chapter: string;

  type: TestType;

  date: string;

  totalMarks: number;

  obtainedMarks: number;

  percentage: number;

  accuracy: number;

  rank: number;

  duration: number;

  completed: boolean;

  notes: string;

  createdAt: string;

  updatedAt: string;

}

export interface TestFilter {

  search: string;

  subject: string;

  type: string;

}

export interface TestStats {

  total: number;

  completed: number;

  pending: number;

  average: number;

  highest: number;

  lowest: number;

  averageAccuracy: number;

}