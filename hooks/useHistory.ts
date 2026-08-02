"use client";

import {
  useEffect,
  useState,
} from "react";

import { HistoryRecord } from "@/types/history";

import {
  loadHistory,
  saveHistory,
} from "@/utils/historyStorage";

export function useHistory() {
  const [records, setRecords] =
    useState<HistoryRecord[]>([]);

  useEffect(() => {
    setRecords(loadHistory());
  }, []);

  useEffect(() => {
    saveHistory(records);
  }, [records]);

  function addRecord(
    record: HistoryRecord
  ) {
    setRecords(prev => [
      ...prev,
      record,
    ]);
  }

  return {
    records,
    addRecord,
  };
}