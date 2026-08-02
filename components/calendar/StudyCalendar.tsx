"use client";

import { useState } from "react";

import CalendarDay from "./CalendarDay";
import CalendarModal from "./CalendarModal";
import MonthNavigator from "./MonthNavigator";

import { months, weekDays } from "@/data/months";
import {
  getDaysInMonth,
  getFirstDay,
  formatDate,
} from "@/utils/calendar";

import { useCalendar } from "@/hooks/useCalendar";

export default function StudyCalendar() {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const [selectedDate, setSelectedDate] =
    useState<string>("");

  const [open, setOpen] = useState(false);

  const { getRecord } = useCalendar();

  const daysInMonth = getDaysInMonth(
    month,
    year
  );

  const firstDay = getFirstDay(
    month,
    year
  );

  const previousMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(
      <div
        key={"empty" + i}
        className="h-24"
      />
    );
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = formatDate(
      year,
      month,
      day
    );

    cells.push(
      <CalendarDay
        key={day}
        day={day}
        selected={selectedDate === date}
        onClick={() => {
          setSelectedDate(date);
          setOpen(true);
        }}
      />
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2>Calendar</h2>
      <div className="grid grid-cols-7 gap-2 mb-3">

        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center font-bold"
          >
            {day}
          </div>
        ))}

      </div>

      <div className="grid grid-cols-7 gap-2">

        {cells}

      </div>

      <CalendarModal
        open={open}
        onClose={() => setOpen(false)}
        date={selectedDate}
        record={getRecord(selectedDate)}
      />

    </div>
  );
}