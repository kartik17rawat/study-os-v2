export interface Task {
  _id: string;

  id?: string;
  // Names
  title: string;
  topic?: string;

  subject: "Physics" | "Chemistry" | "Maths";

  chapter: string;

  material?: string;

  questionNumbers?: string;

  estimatedTime?: number;

  priority: "High" | "Medium" | "Low";

  status: "Pending" | "Completed";

  completed?: boolean;

  dueDate: string;

  date?: string;

  notes?: string;

  createdAt?: string;

  updatedAt?: string;
}
