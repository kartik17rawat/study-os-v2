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

  return (
    <div className="space-y-6">
      {/* Header */}
      <CalendarHeader
        month={currentMonth}
        onPrevious={goToPreviousMonth}
        onNext={goToNextMonth}
        onToday={goToToday}
      />

      {/* Mobile Guide */}
      <div className="rounded-3xl border border-blue-200 bg-blue-50 p-4 shadow-sm">
        <h2 className="text-lg font-bold text-blue-700">
          📅 Click on the date you want to take updates of.
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Date colours show the task status for each day.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
            <span className="text-xl font-bold text-red-600">●</span>
            <div>
              <p className="font-semibold">Red</p>
              <p className="text-xs text-gray-500">Pending</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
            <span className="text-xl font-bold text-yellow-500">●</span>
            <div>
              <p className="font-semibold">Yellow</p>
              <p className="text-xs text-gray-500">Partially Completed</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
            <span className="text-xl font-bold text-green-600">●</span>
            <div>
              <p className="font-semibold">Green</p>
              <p className="text-xs text-gray-500">Completed</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
            <span className="text-xl font-bold text-black">●</span>
            <div>
              <p className="font-semibold">Black</p>
              <p className="text-xs text-gray-500">No Tasks</p>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="overflow-x-auto rounded-3xl bg-white p-2 shadow-lg sm:p-5">
        <CalendarGrid
          days={days}
          selectedDate={selectedDate}
          onSelect={setSelectedDate}
          tasks={tasks}
        />
      </div>

      {/* Selected Date */}
      <div className="rounded-2xl border bg-blue-50 p-4 text-center">
        <p className="text-sm font-medium text-gray-600">Selected Date</p>

        <p className="mt-1 text-lg font-bold text-blue-700">
          {selectedDate ? selectedDate.toDateString() : "No Date Selected"}
        </p>
      </div>

      {/* Tasks */}
      <CalendarTaskList tasks={tasks} selectedDate={selectedDate} />
    </div>
  );
}
