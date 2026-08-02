"use client";

import Link from "next/link";

export default function CalendarPage() {
  const today = new Date();

  const currentMonth = today.toLocaleString("default", {
    month: "long",
  });

  const currentYear = today.getFullYear();

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-6">

        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-4xl font-bold">
              📅 Study Calendar
            </h1>

            <p className="text-gray-500">
              Plan your study schedule.
            </p>
          </div>

          <Link
            href="/"
            className="bg-blue-600 text-white px-5 py-3 rounded-xl"
          >
            Dashboard
          </Link>

        </div>

        <div className="bg-white rounded-xl shadow-md p-6">

          <h2 className="text-2xl font-bold mb-6">
            {currentMonth} {currentYear}
          </h2>

          <div className="grid grid-cols-7 gap-3">

            {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((day)=>(
              <div
                key={day}
                className="font-bold text-center"
              >
                {day}
              </div>
            ))}

            {days.map((day)=>(
              <button
                key={day}
                className="h-16 rounded-lg border hover:bg-blue-100 transition"
              >
                {day}
              </button>
            ))}

          </div>

        </div>

      </div>
    </main>
  );
}