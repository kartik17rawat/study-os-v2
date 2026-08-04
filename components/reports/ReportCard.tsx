"use client";

import ReportSummary from "./ReportSummary";
import ExportButtons from "./ExportButtons";

export default function ReportCard() {
  return (
    <div className="space-y-6">

      <ReportSummary />

      <ExportButtons />

    </div>
  );
}