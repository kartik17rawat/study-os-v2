"use client";

import { DailyRecord } from "@/types/dailyRecord";

export function useCalendar() {
  const getRecord = (date: string): DailyRecord | undefined => {
    if (typeof window === "undefined") return undefined;

    const data = localStorage.getItem("daily-records");

    if (!data) return undefined;

    const records: DailyRecord[] = JSON.parse(data);

    return records.find((r) => r.date === date);
  };

  return {
    getRecord,
  };
}