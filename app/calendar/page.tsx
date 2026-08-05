"use client";

import Link from "next/link";
import Calendar from "@/components/calendar/Calendar";

export default function CalendarPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">📅 Study Calendar</h1>

            <p className="text-gray-500">Plan your study schedule.</p>
          </div>

          <Link
            href="/"
            className="bg-blue-600 text-white px-5 py-3 rounded-xl"
          >
            Dashboard
          </Link>
        </div>

        <Calendar />
      </div>
    </main>
  );
}
