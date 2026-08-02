export function getDaysInMonth(
  month: number,
  year: number
) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDay(
  month: number,
  year: number
) {
  return new Date(year, month, 1).getDay();
}

export function formatDate(
  year: number,
  month: number,
  day: number
) {
  return `${year}-${String(month + 1).padStart(
    2,
    "0"
  )}-${String(day).padStart(2, "0")}`;
}