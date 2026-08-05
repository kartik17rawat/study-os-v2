"use client";

import { useReport } from "@/hooks/useReport";

export default function ReportPreview() {
  const report = useReport();

  return (
    <div className="rounded-3xl border bg-white p-6 shadow-lg">
      <h2 className="text-3xl font-bold">📄 Report Preview</h2>

      <p className="mt-2 text-gray-500">
        Preview your study report before exporting.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Student</h3>

          <p>{report.studentName}</p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Date</h3>

          <p>{report.date}</p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Total Tasks</h3>

          <p>{report.totalTasks}</p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Completed</h3>

          <p>{report.completedTasks}</p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Pending</h3>

          <p>{report.pendingTasks}</p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Completion</h3>

          <p>{report.completion}%</p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Study Hours</h3>

          <p>{report.studyHours} h</p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Physics</h3>

          <p>{report.physics}</p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Chemistry</h3>

          <p>{report.chemistry}</p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-4">
          <h3 className="font-semibold">Maths</h3>

          <p>{report.maths}</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-blue-50 p-5">
        <h3 className="text-lg font-bold">🤖 AI Summary</h3>

        <p className="mt-3 text-gray-700">{report.aiSummary}</p>
      </div>
    </div>
  );
}
