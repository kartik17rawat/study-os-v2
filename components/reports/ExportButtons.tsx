"use client";

import jsPDF from "jspdf";
import { saveAs } from "file-saver";
import { useReports } from "@/hooks/useReports";

export default function ExportButtons() {
  const { report } = useReports();

  function exportPDF() {
    const pdf = new jsPDF();

    pdf.setFontSize(20);
    pdf.text("Study OS Report", 20, 20);

    pdf.setFontSize(12);

    pdf.text(`Date: ${report.date}`, 20, 40);

    pdf.text(
      `Tasks: ${report.completedTasks}/${report.totalTasks}`,
      20,
      55
    );

    pdf.text(
      `Tests: ${report.completedTests}/${report.totalTests}`,
      20,
      70
    );

    pdf.text(
      `Revisions: ${report.completedRevisions}/${report.totalRevisions}`,
      20,
      85
    );

    pdf.text(
      `Study Time: ${report.studyMinutes} min`,
      20,
      100
    );

    pdf.text(
      `Productivity: ${report.productivity}%`,
      20,
      115
    );

    pdf.text(
      `Study Streak: ${report.studyStreak} days`,
      20,
      130
    );

    pdf.text(
      `Strongest Subject: ${report.strongestSubject}`,
      20,
      145
    );

    pdf.text(
      `Weakest Subject: ${report.weakestSubject}`,
      20,
      160
    );

    pdf.save("Study-Report.pdf");
  }

  function exportCSV() {
    const csv = `Field,Value
Date,${report.date}
Tasks,${report.completedTasks}/${report.totalTasks}
Tests,${report.completedTests}/${report.totalTests}
Revisions,${report.completedRevisions}/${report.totalRevisions}
Study Minutes,${report.studyMinutes}
Productivity,${report.productivity}
Study Streak,${report.studyStreak}
Strongest Subject,${report.strongestSubject}
Weakest Subject,${report.weakestSubject}`;

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    saveAs(blob, "Study-Report.csv");
  }

  return (
    <div className="flex gap-4">

      <button
        onClick={exportPDF}
        className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl"
      >
        📄 Export PDF
      </button>

      <button
        onClick={exportCSV}
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl"
      >
        📊 Export CSV
      </button>

    </div>
  );
}