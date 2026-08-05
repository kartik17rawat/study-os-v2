"use client";

export default function AnalyticsFilters() {
  return (
    <div className="bg-white rounded-xl shadow p-4 border">
      <select className="border rounded-lg p-2">
        <option>Last 7 Days</option>
        <option>Last 30 Days</option>
        <option>This Year</option>
      </select>
    </div>
  );
}
