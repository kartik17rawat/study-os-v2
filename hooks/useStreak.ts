"use client";

import { useEffect, useState } from "react";
import { Streak } from "@/types/streak";

const STORAGE_KEY = "study-os-streak";

export function useStreak() {
  const [streak, setStreak] = useState<Streak>({
    current: 0,
    longest: 0,
    lastStudyDate: "",
    totalStudyDays: 0,
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      setStreak(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(streak)
    );
  }, [streak]);

  function updateStreak() {
    const today = new Date().toISOString().split("T")[0];

    if (streak.lastStudyDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayString = yesterday
      .toISOString()
      .split("T")[0];

    let current = 1;

    if (streak.lastStudyDate === yesterdayString) {
      current = streak.current + 1;
    }

    setStreak({
      current,
      longest: Math.max(current, streak.longest),
      lastStudyDate: today,
      totalStudyDays: streak.totalStudyDays + 1,
    });
  }

  return {
    streak,
    updateStreak,
  };
}