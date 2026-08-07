"use client";

import Link from "next/link";
import Calendar from "@/components/calendar/Calendar";

export default function CalendarPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              📅 Study Calendar
            </h1>

            <p className="mt-2 text-gray-500">
              Plan your study schedule.
            </p>
          </div>

          <Link
            href="/"
            className="w-full rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Instructions */}
        <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
          <h2 className="text-lg font-bold text-blue-700">
            📅 Click on the date you want to take updates of.
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            The colour of the date indicates the task status for that day.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
              <span className="text-2xl font-bold text-red-600">
                ●
              </span>

              <div>
                <p className="font-semibold">
                  Red
                </p>

                <p className="text-xs text-gray-500">
                  Pending Tasks
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
              <span className="text-2xl font-bold text-yellow-500">
                ●
              </span>

              <div>
                <p className="font-semibold">
                  Yellow
                </p>

                <p className="text-xs text-gray-500">
                  Partially Completed
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
              <span className="text-2xl font-bold text-green-600">
                ●
              </span>

              <div>
                <p className="font-semibold">
                  Green
                </p>

                <p className="text-xs text-gray-500">
                  All Tasks Completed
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
              <span className="text-2xl font-bold text-black">
                ●
              </span>

              <div>
                <p className="font-semibold">
                  Black
                </p>

                <p className="text-xs text-gray-500">
                  No Tasks
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar */}
        <Calendar />
      </div>
    </main>
  );
}
