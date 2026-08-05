"use client";

export default function ReportHistory() {
  const reports = [
    {
      id: 1,
      title: "Weekly Report",
      date: "05 Aug 2026",
    },
    {
      id: 2,
      title: "Monthly Report",
      date: "01 Aug 2026",
    },
  ];

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-6">📜 Report History</h2>

      <div className="space-y-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="flex items-center justify-between rounded-2xl border p-4"
          >
            <div>
              <h3 className="font-semibold">{report.title}</h3>

              <p className="text-sm text-gray-500">{report.date}</p>
            </div>

            <button className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
              Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
