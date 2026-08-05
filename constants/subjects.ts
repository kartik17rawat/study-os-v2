export const SUBJECTS = [
  "Physics",
  "Chemistry",
  "Maths",
  "Biology",
  "English",
  "Hindi",
  "Physical Education",
] as const;

export type Subject = (typeof SUBJECTS)[number];

export const SUBJECT_COLORS: Record<Subject, string> = {
  Physics: "#3B82F6",
  Chemistry: "#10B981",
  Maths: "#F59E0B",
  Biology: "#22C55E",
  English: "#8B5CF6",
  Hindi: "#EF4444",
  "Physical Education": "#06B6D4",
};
