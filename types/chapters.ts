export type ChapterSubject =
  | "Physics"
  | "Chemistry"
  | "Maths";

export type ChapterStatus =
  | "Not Started"
  | "In Progress"
  | "Completed";

export interface Chapter {

  id: string;

  subject: ChapterSubject;

  name: string;

  totalTopics: number;

  completedTopics: number;

  status: ChapterStatus;

  mastery: number;

  notes: string;

  createdAt: string;

  updatedAt: string;

}

export interface ChapterFilter {

  search: string;

  subject: string;

  status: string;

}

export interface ChapterStats {

  total: number;

  completed: number;

  inProgress: number;

  pending: number;

}