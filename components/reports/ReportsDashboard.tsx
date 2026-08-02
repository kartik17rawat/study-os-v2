"use client";

import ReportsHeader from "./ReportsHeader";
import ReportSummary from "./ReportSummary";
import ReportFilters from "./ReportFilters";
import DailyReportCard from "./DailyReportCard";
import WeeklyReportCard from "./WeeklyReportCard";
import MonthlyReportCard from "./MonthlyReportCard";
import EndDayButton from "./EndDayButton";

export default function ReportsDashboard() {
  return (
    <div className="space-y-6">

      <ReportsHeader />

      <ReportSummary />

      <ReportFilters />

      <DailyReportCard />

      <WeeklyReportCard />

      <MonthlyReportCard />

      <EndDayButton />

    </div>
  );
}