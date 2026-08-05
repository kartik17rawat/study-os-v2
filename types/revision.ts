export type RevisionStatus = "Pending" | "Completed";

export interface Revision {
  _id: string;
  id: string;

  title: string;

  subject: "Physics" | "Chemistry" | "Maths";

  chapter: string;

  topic?: string;

  revisionDate: string;

  nextRevision?: string;

  duration: number;

  difficulty: "Easy" | "Medium" | "Hard";

  stage:
    | "Revision 1"
    | "Revision 2"
    | "Revision 3"
    | "Revision 4"
    | "Final Revision";

  notes?: string;

  completed?: boolean;

  status: RevisionStatus;

  createdAt?: string;

  updatedAt?: string;
}

export interface RevisionPayload {
  title: string;

  subject: "Physics" | "Chemistry" | "Maths";

  chapter: string;

  topic?: string;

  revisionDate: string;

  nextRevision?: string;

  duration: number;

  difficulty?: "Easy" | "Medium" | "Hard";

  stage:
    | "Revision 1"
    | "Revision 2"
    | "Revision 3"
    | "Revision 4"
    | "Final Revision";

  notes?: string;

  status: RevisionStatus;
}

export interface RevisionFilter {
  search: string;

  subject: "" | "Physics" | "Chemistry" | "Maths";

  difficulty: "" | "Easy" | "Medium" | "Hard";

  status: "" | "Pending" | "Completed";
}

export interface RevisionStats {
  total: number;
  completed: number;
  pending: number;
}
