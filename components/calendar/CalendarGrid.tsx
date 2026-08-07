"use client";

import CalendarDay from "./CalendarDay";
import { CalendarDay as Day } from "@/types/calendar";
import { Task } from "@/types/task";

interface CalendarGridProps {
  days: Day[];
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
  tasks?: Task[];
}

export default function CalendarGrid({
  days,
  selectedDate,
  onSelect,
  tasks = [],
}: CalendarGridProps) {
  const desktopWeekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const mobileWeekDays = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className="w-full">
      {/* Week Header */}

      <div className="mb-3 grid grid-cols-7 gap-1 sm:gap-3">
        {desktopWeekDays.map((day, index) => (
          <div
            key={index}
            className="rounded-xl bg-gray-100 py-2 text-center font-semibold"
          >
            <span className="hidden sm:inline">{day}</span>

            <span className="sm:hidden">{mobileWeekDays[index]}</span>
          </div>
        ))}
      </div>

      {/* Calendar */}

      <div className="grid grid-cols-7 gap-1 sm:gap-3">
        {days.map((day) => {
          const dateString = `${day.date.getFullYear()}-${String(
            day.date.getMonth() + 1
          ).padStart(2, "0")}-${String(day.date.getDate()).padStart(2, "0")}`;

          const dayTasks = tasks.filter(
            (task) => task.dueDate.split("T")[0] === dateString
          );

          const completed = dayTasks.filter(
            (task) => task.status === "Completed"
          ).length;

          const pending = dayTasks.length - completed;

          const highPriority = dayTasks.filter(
            (task) => task.priority === "High"
          ).length;

          return (
            <CalendarDay
              key={dateString}
              day={day}
              totalTasks={dayTasks.length}
              completed={completed}
              pending={pending}
              highPriority={highPriority}
              isSelected={
                selectedDate?.toDateString() === day.date.toDateString()
              }
              onSelect={onSelect}
            />
          );
        })}
      </div>
    </div>
  );
}
