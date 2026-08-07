"use client";

import { useRouter } from "next/navigation";
import { CalendarDay as Day } from "@/types/calendar";
import { formatLocalDate } from "@/utils/date";

interface CalendarDayProps {
  day: Day;
  isSelected: boolean;
  totalTasks: number;
  completed: number;
  pending: number;
  highPriority: number;
  onSelect: (date: Date) => void;
}

export default function CalendarDay({
  day,
  isSelected,
  totalTasks,
  completed,
  pending,
  highPriority,
  onSelect,
}: CalendarDayProps) {
  const router = useRouter();

  function handleClick() {
    onSelect(day.date);

    const date = formatLocalDate(day.date);

    router.push(`/calendar/${date}`);
  }

  const progress =
    totalTasks === 0 ? 0 : Math.round((completed / totalTasks) * 100);

  /* ---------- Date Colour ---------- */

  const dateColor =
    totalTasks === 0
      ? "text-black"
      : pending === 0
        ? "text-green-600"
        : completed === 0
          ? "text-red-600"
          : "text-yellow-500";

  return (
    <button
      onClick={handleClick}
      className={`
        relative
        h-16 sm:h-28 lg:h-32
        rounded-2xl
        border
        p-2
        sm:p-3
        text-left
        transition-all
        duration-200
        hover:shadow-lg
        hover:scale-[1.02]

        ${day.isCurrentMonth ? "bg-white" : "bg-gray-100 text-gray-400"}

        ${day.isToday ? "border-2 border-blue-600" : "border-gray-200"}

        ${isSelected ? "ring-2 ring-blue-500" : ""}
      `}
    >
      {/* Date */}

      <div className="flex items-start justify-between">
        <span className={`text-lg sm:text-xl font-bold ${dateColor}`}>
          {day.day}
        </span>

        {highPriority > 0 && (
          <span className="hidden sm:flex rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
            {highPriority}
          </span>
        )}
      </div>

      {/* Mobile */}

      <div className="mt-2 sm:hidden">
        {totalTasks > 0 && (
          <div className="flex items-center gap-1 text-xs font-semibold">
            📚 {totalTasks}
          </div>
        )}
      </div>

      {/* Desktop */}

      <div className="hidden sm:block">
        {totalTasks > 0 ? (
          <>
            <div className="mt-3 text-sm font-medium">
              📚 {totalTasks} Task
              {totalTasks > 1 ? "s" : ""}
            </div>

            <div className="mt-1 text-xs text-green-600">✅ {completed}</div>

            <div className="text-xs text-orange-500">⏳ {pending}</div>

            <div className="mt-2">
              <div className="h-1.5 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-gray-400">
            No Tasks
          </div>
        )}
      </div>
    </button>
  );
}
