"use client";

import { useEffect, useState } from "react";
import { DailyReport } from "@/types/dailyReport";

const STORAGE_KEY = "study-os-daily-report";

export function useDailyReport() {
  const today = new Date().toISOString().split("T")[0];

  const [report, setReport] = useState<DailyReport>({
    id: crypto.randomUUID(),
    date: today,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    completionPercentage: 0,
    plannedStudyMinutes: 600,
    actualStudyMinutes: 0,
    targetHours: 10,
    mood: 3,
    reflection: "",
    tomorrowPlan: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  useEffect(() => {
    const saved = localStorage.getItem(
      `${STORAGE_KEY}-${today}`
    );

    if (saved) {
      setReport(JSON.parse(saved));
    }
  }, [today]);

  useEffect(() => {
    localStorage.setItem(
      `${STORAGE_KEY}-${today}`,
      JSON.stringify(report)
    );
  }, [report, today]);

  function updateReport(
    data: Partial<DailyReport>
  ) {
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