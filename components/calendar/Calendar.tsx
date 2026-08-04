"use client";

import { useTasks } from "@/hooks/useTasks";
import { useCalendar } from "@/hooks/useCalendar";

import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";

export default function Calendar() {
  const {
    currentMonth,
    selectedDate,
    days,
    setSelectedDate,
    goToNextMonth,
    goToPreviousMonth,
    goToToday,
  } = useCalendar();

  const { tasks } = useTasks();

  const taskDates = tasks.map((task) =>
    new Date(task.dueDate)
      .toISOString()
      .split("T")[0]
  );

  return (
    <div className="space-y-6">

      <CalendarHeader
        month={currentMonth}
        onPrevious={goToPreviousMonth}
        onNext={goToNextMonth}
        onToday={goToToday}
      />

      <CalendarGrid
        days={days}
        selectedDate={selectedDate}
        onSelect={setSelectedDate}
        taskDates={taskDates}
      />

    </div>
  );
}