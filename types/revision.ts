export type RevisionSubject =
  | "Physics"
  | "Chemistry"
  | "Maths";

export type RevisionDifficulty =
  | "Easy"
  | "Medium"
  | "Hard";

export type RevisionStatus =
  | "Pending"
  | "Completed";

export interface Revision {

  id: string;

  subject: RevisionSubject;

  chapter: string;

  topic: string;

  revisionNumber: number;

  difficulty: RevisionDifficulty;

  status: RevisionStatus;

  completed: boolean;

  notes: string;

  nextRevision: string;

  createdAt: string;

  updatedAt: string;

}

export interface RevisionFilter {

  search: string;

  subject: string;

  difficulty: string;

  status: string;

}

export interface RevisionStats {

  total: number;

  completed: number;

  pending: number;

  completion: number;

}