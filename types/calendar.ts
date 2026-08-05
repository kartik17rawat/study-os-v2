export interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
}

export interface CalendarTask {
  id: string;
  title: string;
  subject: "Physics" | "Chemistry" | "Maths";
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  status: "Pending" | "Completed";
}

export interface CalendarState {
  currentMonth: Date;
  selectedDate: Date | null;
}
