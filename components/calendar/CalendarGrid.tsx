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
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <div className="grid grid-cols-7 gap-3 mb-4">
        {weekDays.map((day) => (
          <div key={day} className="text-center font-bold text-gray-600">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-3">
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
