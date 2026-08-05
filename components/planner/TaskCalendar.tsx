"use client";

import Calendar from "@/components/calendar/Calendar";

export default function TaskCalendar() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">📅 Planner Calendar</h2>

      <Calendar />
    </div>
  );
}
