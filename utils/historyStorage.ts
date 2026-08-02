import { HistoryRecord } from "@/types/history";

const KEY = "study-os-history";

export function loadHistory(): HistoryRecord[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(KEY);

  if (!data) return [];

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function saveHistory(
  history: HistoryRecord[]
) {
  if (typeof window === "undefined") return;

  localStorage.setItem(
    KEY,
    JSON.stringify(history)
  );
}