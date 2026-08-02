"use client";

import { useEffect, useState } from "react";

import { DailyReport } from "@/types/reports";

import {
  loadReports,
  saveReports,
} from "@/utils/reportsStorage";

export function useReports() {
  const [reports, setReports] =
    useState<DailyReport[]>([]);

  useEffect(() => {
    setReports(loadReports());
  }, []);

  useEffect(() => {
    saveReports(reports);
  }, [reports]);

  function addReport(
    report: DailyReport
  ) {
    setReports(prev => [
      ...prev,
      report,
    ]);
  }

  function deleteReport(id: string) {
    setReports(prev =>
      prev.filter(r => r.id !== id)
    );
  }

  return {
    reports,
    addReport,
    deleteReport,
  };
}