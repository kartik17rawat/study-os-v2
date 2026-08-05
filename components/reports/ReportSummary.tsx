"use client";

import { useReports } from "@/hooks/useReports";

export default function ReportSummary() {
  const { report } = useReports();

  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6">
      <h2 className="text-2xl font-bold mb-6">📄 Study Report</h2>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <p>
            <strong>Date:</strong> {report.date}
          </p>
          <p>
            <strong>Study Time:</strong> {report.studyMinutes} min
          </p>
          <p>
            <strong>Productivity:</strong> {report.productivity}%
          </p>
          <p>
            <strong>Study Streak:</strong> {report.studyStreak} days
          </p>
        </div>

        <div>
          <p>
            <strong>Tasks:</strong> {report.completedTasks}/{report.totalTasks}
          </p>
          <p>
            <strong>Tests:</strong> {report.completedTests}/{report.totalTests}
          </p>
          <p>
            <strong>Revisions:</strong> {report.completedRevisions}/
            {report.totalRevisions}
          </p>
        </div>
      </div>

      <div className="mt-6 border-t pt-4">
        <p>
          <strong>Strongest Subject:</strong> {report.strongestSubject}
        </p>

        <p className="mt-2">
          <strong>Weakest Subject:</strong> {report.weakestSubject}
        </p>
      </div>
    </div>
  );
}
