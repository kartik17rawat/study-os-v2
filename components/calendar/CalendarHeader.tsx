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
    <div className="bg-white rounded-xl shadow p-5 flex items-center justify-between">

      <button
        onClick={onPrevious}
        className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
      >
        ◀
      </button>

      <div className="text-center">
        <h2 className="text-2xl font-bold">
          {monthName}
        </h2>

        <button
          onClick={onToday}
          className="text-blue-600 hover:underline mt-1"
        >
          Go to Today
        </button>
      </div>

      <button
        onClick={onNext}
        className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
      >
        ▶
      </button>

    </div>
  );
}