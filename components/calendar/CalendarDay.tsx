"use client";

import { useRouter } from "next/navigation";
import { CalendarDay as Day } from "@/types/calendar";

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
    console.log("Clicked", day.date);

    onSelect(day.date);

    const year = day.date.getFullYear();
const month = String(day.date.getMonth() + 1).padStart(2, "0");
const dayNumber = String(day.date.getDate()).padStart(2, "0");

const date = `${year}-${month}-${dayNumber}`;

    console.log("Navigate to", `/calendar/${date}`);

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

        ${day.isToday ? "border-blue-600 border-2" : "border-gray-200"}

        ${isSelected ? "ring-2 ring-blue-500" : ""}
      `}
    >
      {/* Date */}

      <div className="flex justify-between items-start">
        <span className="font-bold text-lg">{day.day}</span>

        {highPriority > 0 && (
          <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            🔴 {highPriority}
          </span>
        )}
      </div>

      {/* Task Count */}

      {totalTasks > 0 ? (
        <>
          <div className="mt-3 text-sm font-medium">
            📚 {totalTasks} Task
            {totalTasks > 1 ? "s" : ""}
          </div>

          <div className="text-xs text-green-600 mt-1">✅ {completed}</div>

          <div className="text-xs text-orange-500">⏳ {pending}</div>

          {/* Progress */}

          <div className="mt-2">
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full"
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
    </button>
  );
}
