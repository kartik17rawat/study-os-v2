"use client";

import Calendar from "@/components/calendar/Calendar";

export default function TaskCalendar() {
  return (
    <div className="w-full rounded-3xl bg-white p-5 shadow-lg">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-bold">📅 Planner Calendar</h2>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          Monthly View
        </span>
      </div>

      <div className="overflow-x-auto">
        <Calendar />
      </div>
    </div>
  );
}
