import { CalendarDay } from "@/types/calendar";

export function getMonthName(date: Date) {
  return date.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
}

export function getCalendarDays(currentMonth: Date): CalendarDay[] {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const startDay = firstDay.getDay();
  const daysInMonth = lastDay.getDate();

  const today = new Date();

  const days: CalendarDay[] = [];

  // Previous Month
  for (let i = startDay; i > 0; i--) {
    const date = new Date(year, month, 1 - i);

    days.push({
      date,
      day: date.getDate(),
      isCurrentMonth: false,
      isToday: false,
    });
  }

  // Current Month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);

    days.push({
      date,
      day,
      isCurrentMonth: true,
      isToday:
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear(),
    });
  }

  // Next Month
  while (days.length % 7 !== 0) {
    const nextDay = days.length - (startDay + daysInMonth) + 1;

    const date = new Date(year, month + 1, nextDay);

    days.push({
      date,
      day: date.getDate(),
      isCurrentMonth: false,
      isToday: false,
    });
  }

  return days;
}

export function nextMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 1);
}

export function previousMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() - 1, 1);
}

export function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDay(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

// ✅ Local Date Formatter (No UTC Conversion)
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
