"use client";

import { generateReport } from "@/lib/reportGenerator";
import { useReport } from "@/hooks/useReport";

export default function ExportButton() {
  const report = useReport();

  function handleExport() {
    generateReport(report);
  }

  return (
    <button
      onClick={handleExport}
      className="
        w-full
        rounded-2xl
        bg-blue-600
        px-5
        py-3
        text-white
        font-semibold
        transition
        hover:bg-blue-700
        active:scale-95
      "
    >
      📄 Export PDF Report
    </button>
  );
}
