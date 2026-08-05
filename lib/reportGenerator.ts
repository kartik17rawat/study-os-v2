import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export interface ReportData {
  studentName: string;

  date: string;

  totalTasks: number;

  completedTasks: number;

  pendingTasks: number;

  studyHours: number;

  completion: number;

  physics: number;

  chemistry: number;

  maths: number;

  aiSummary: string;
}

export function generateReport(report: ReportData) {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(24);
  doc.text("Study OS Report", 105, 20, {
    align: "center",
  });

  doc.setFontSize(12);

  doc.text(`Student: ${report.studentName}`, 14, 35);

  doc.text(`Date: ${report.date}`, 14, 43);

  doc.text(`Study Hours: ${report.studyHours}`, 14, 51);

  autoTable(doc, {
    startY: 60,

    head: [["Statistic", "Value"]],

    body: [
      ["Total Tasks", report.totalTasks],
      ["Completed", report.completedTasks],
      ["Pending", report.pendingTasks],
      ["Completion %", `${report.completion}%`],
    ],
  });

  autoTable(doc, {
    startY: 110,

    head: [["Subject", "Completed Tasks"]],

    body: [
      ["Physics", report.physics],
      ["Chemistry", report.chemistry],
      ["Maths", report.maths],
    ],
  });

  doc.setFontSize(14);

  doc.text("AI Summary", 14, 170);

  doc.setFontSize(11);

  doc.text(report.aiSummary, 14, 180, {
    maxWidth: 180,
  });

  doc.save(`StudyOS_Report_${report.date}.pdf`);
}
