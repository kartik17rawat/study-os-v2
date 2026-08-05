"use client";

import ReportSummary from "./ReportSummary";
import ExportButton from "./ExportButton";
import ReportPreview from "./ReportPreview";
import ReportStats from "./ReportStats";

export default function ReportCard() {
  return (
    <div className="space-y-6">
      <ReportSummary />

      <ReportStats />

      <div className="mt-6">
        <ExportButton />
      </div>

      <div className="mt-6">
        <ReportPreview />
      </div>
    </div>
  );
}
