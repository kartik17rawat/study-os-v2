"use client";

import { useTasks } from "@/hooks/useTasks";
import { useCalendar } from "@/hooks/useCalendar";

import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import CalendarTaskList from "./CalendarTaskList";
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

  const calendarTasks = tasks;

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
        tasks={calendarTasks}
      />
      <p className="text-red-600 font-bold">
        Selected Date: {selectedDate ? selectedDate.toDateString() : "None"}
      </p>
      <CalendarTaskList tasks={tasks} selectedDate={selectedDate} />
    </div>
  );
}
