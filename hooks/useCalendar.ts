"use client";

import { useMemo, useState } from "react";

import {
  getCalendarDays,
  nextMonth,
  previousMonth,
} from "@/utils/calendar";

export function useCalendar() {
  const [currentMonth, setCurrentMonth] =
    useState(new Date());

  const [selectedDate, setSelectedDate] =
    useState<Date | null>(new Date());

  const days = useMemo(
    () => getCalendarDays(currentMonth),
    [currentMonth]
  );

  function goToNextMonth() {
    setCurrentMonth(
      nextMonth(currentMonth)
    );
  }

  function goToPreviousMonth() {
    setCurrentMonth(
      previousMonth(currentMonth)
    );
  }

  function goToToday() {
    const today = new Date();

    setCurrentMonth(today);
    setSelectedDate(today);
  }

  return {
    currentMonth,
    selectedDate,
    days,

    setSelectedDate,

    goToNextMonth,
    goToPreviousMonth,
    goToToday,
  };
}