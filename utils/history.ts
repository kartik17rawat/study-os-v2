import { HistoryRecord } from "@/types/history";

export function historyAverageHours(
  records: HistoryRecord[]
) {
  if (records.length === 0) return 0;

  return Math.round(
    records.reduce(
      (sum, r) => sum + r.studyHours,
      0
    ) / records.length
  );
}