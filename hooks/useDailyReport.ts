"use client";

import { useEffect, useState } from "react";
import { DailyRecord } from "@/types/dailyRecord";

const STORAGE_KEY = "study-os-daily-report";

export function useDailyReport() {
  const today = new Date().toISOString().split("T")[0];

  const [report, setReport] = useState<DailyRecord>({
    id: crypto.randomUUID(),

    date: today,

    totalTasks: 0,

    completedTasks: 0,

    pendingTasks: 0,

    completionPercentage: 0,

    plannedMinutes: 600,

    actualMinutes: 0,

    tasksCompleted: [],

    tasksPending: [],

    mood: "",

    reflection: "",

    tomorrowPlan: "",

    createdAt: new Date().toISOString(),

    updatedAt: new Date().toISOString(),
  });

  useEffect(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}-${today}`);

    if (saved) {
      try {
        setReport(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to parse saved report:", error);
      }
    }
  }, [today]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}-${today}`, JSON.stringify(report));
  }, [report, today]);

  function updateReport(data: Partial<DailyRecord>) {
    setReport((prev) => ({
      ...prev,
      ...data,
      updatedAt: new Date().toISOString(),
    }));
  }

  return {
    report,
    updateReport,
  };
}
