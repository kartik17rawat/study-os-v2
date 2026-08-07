"use client";

interface CalendarHeaderProps {
  month: Date;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function CalendarHeader({
  month,
  onPrevious,
  onNext,
  onToday,
}: CalendarHeaderProps) {
  const monthName = month.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-lg sm:flex-row sm:items-center sm:justify-between">
      <button
        onClick={onPrevious}
        className="rounded-xl bg-gray-100 px-5 py-3 text-lg font-bold transition hover:bg-gray-200"
      >
        ◀
      </button>

      <div className="text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">{monthName}</h2>

        <button
          onClick={onToday}
          className="mt-2 rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-200"
        >
          📍 Today
        </button>
      </div>

      <button
        onClick={onNext}
        className="rounded-xl bg-gray-100 px-5 py-3 text-lg font-bold transition hover:bg-gray-200"
      >
        ▶
      </button>
    </div>
  );
}
