import { DailyReport } from "@/types/reports";

const STORAGE_KEY = "study-os-reports";

export function loadReports(): DailyReport[] {

  if (typeof window === "undefined") {
    return [];
  }

  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  try {
    return JSON.parse(data) as DailyReport[];
  } catch {
    return [];
  }

}

export function saveReports(
  reports: DailyReport[]
): void {

  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(reports)
  );

}

export function clearReports(): void {

  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);

}