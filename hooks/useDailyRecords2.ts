"use client";

import { useEffect, useState } from "react";
import { DailyRecord } from "@/types/dailyRecord";

const STORAGE_KEY = "study-os-daily-records";

export function useDailyRecords() {
  const [records, setRecords] = useState<DailyRecord[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      setRecords(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(records)
    );
  }, [records]);

  function saveRecord(record: DailyRecord) {
    setRecords((prev) => {
      const index = prev.findIndex(
        (r) => r.date === record.date
      );

      if (index >= 0) {
        const copy = [...prev];
        copy[index] = record;
        return copy;
      }

      return [...prev, record];
    });
  }

  function getRecord(date: string) {
    return records.find((r) => r.date === date);
  }

  function deleteRecord(date: string) {
    setRecords((prev) =>
      prev.filter((r) => r.date !== date)
    );
  }

  return {
    records,
    saveRecord,
    getRecord,
    deleteRecord,
  };
}