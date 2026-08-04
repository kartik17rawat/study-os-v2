export type TestStatus =
  | "Pending"
  | "Pending Analysis"
  | "Completed"
  | "Analyzed";

export interface Test {
 _id: string;
id: string;

  title: string;

  subject: "Physics" | "Chemistry" | "Maths";

  chapter: string;

  type:
  | "Chapter Test"
  | "Part Test"
  | "Mock Test"
  | "JEE Main"
  | "JEE Advanced";
  
  testDate: string;

  duration: number;

  totalMarks: number;

  obtainedMarks: number;

  accuracy: number;

  rank: number;

  notes?: string;

  status: TestStatus;

  createdAt?: string;

  updatedAt?: string;
}

export interface TestPayload {
  title: string;
  subject: "Physics" | "Chemistry" | "Maths";
  chapter: string;
  type: string;
  testDate: string;
  duration: number;
  totalMarks: number;
  obtainedMarks: number;
  accuracy: number;
  rank: number;
  notes?: string;
  status: TestStatus;
}