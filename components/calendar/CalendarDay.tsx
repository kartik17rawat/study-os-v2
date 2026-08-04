"use client";

import { CalendarDay as Day } from "@/types/calendar";

interface CalendarDayProps {
  day: Day;
  isSelected: boolean;
  hasTasks?: boolean;
  onSelect: (date: Date) => void;
}

export default function CalendarDay({
  day,
  isSelected,
  hasTasks = false,
  onSelect,
}: CalendarDayProps) {
  return (
    <button
      onClick={() => onSelect(day.date)}
      className={`
        relative
        h-24
        border
        rounded-xl
        transition-all
        hover:bg-blue-50

        ${
          day.isCurrentMonth
            ? "bg-white"
            : "bg-gray-100 text-gray-400"
        }

        ${
          day.isToday
            ? "border-blue-600 border-2"
            : "border-gray-200"
        }

        ${
          isSelected
            ? "ring-2 ring-blue-500"
            : ""
        }
      `}
    >
      <span className="absolute top-2 left-2 font-semibold">
        {day.day}
      </span>

      {hasTasks && (
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-red-500" />
      )}
    </button>
  );
}