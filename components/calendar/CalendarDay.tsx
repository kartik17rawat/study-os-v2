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
    console.log("Raw Date:", day.date);
    console.log("Local:", day.date.toString());
    console.log("ISO:", day.date.toISOString());
    console.log("Formatted:", formatLocalDate(day.date));

    console.log("Clicked:", day.date);

    onSelect(day.date);

    const date = formatLocalDate(day.date);

    console.log("Navigate to:", `/calendar/${date}`);

    router.push(`/calendar/${date}`);
  }

  const progress =
    totalTasks === 0 ? 0 : Math.round((completed / totalTasks) * 100);

  return (
    <button
      onClick={handleClick}
      className={`
        relative
        h-28
        rounded-xl
        border
        p-2
        text-left
        transition-all
        hover:shadow-lg
        hover:scale-[1.02]

        ${day.isCurrentMonth ? "bg-white" : "bg-gray-100 text-gray-400"}

        ${day.isToday ? "border-2 border-blue-600" : "border-gray-200"}

        ${isSelected ? "ring-2 ring-blue-500" : ""}
      `}
    >
      <div className="flex justify-between items-start">
        <span className="text-lg font-bold">{day.day}</span>

        {highPriority > 0 && (
          <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
            🔴 {highPriority}
          </span>
        )}
      </div>

      {totalTasks > 0 ? (
        <>
          <div className="mt-3 text-sm font-medium">
            📚 {totalTasks} Task{totalTasks > 1 ? "s" : ""}
          </div>

          <div className="mt-1 text-xs text-green-600">✅ {completed}</div>

          <div className="text-xs text-orange-500">⏳ {pending}</div>

          <div className="mt-2">
            <div className="h-1.5 overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-blue-600"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </>
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-gray-400">
          No Tasks
        </div>
      )}
    </button>
  );
}
