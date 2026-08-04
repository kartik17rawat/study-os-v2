"use client";

import CalendarDay from "./CalendarDay";
import { CalendarDay as Day } from "@/types/calendar";

interface CalendarGridProps {
  days: Day[];
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
  taskDates?: string[];
}

export default function CalendarGrid({
  days,
  selectedDate,
  onSelect,
  taskDates = [],
}: CalendarGridProps) {
  const weekDays = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];

  return (
    <div className="bg-white rounded-xl shadow p-5">

      <div className="grid grid-cols-7 gap-3 mb-4">

        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center font-bold text-gray-600"
          >
            {day}
          </div>
        ))}

      </div>

      <div className="grid grid-cols-7 gap-3">

        {days.map((day) => {
          const dateString =
            day.date.toISOString().split("T")[0];

          const hasTasks =
            taskDates.includes(dateString);

          return (
            <CalendarDay
              key={dateString}
              day={day}
              hasTasks={hasTasks}
              isSelected={
                selectedDate?.toDateString() ===
                day.date.toDateString()
              }
              onSelect={onSelect}
            />
          );
        })}

      </div>

    </div>
  );
}