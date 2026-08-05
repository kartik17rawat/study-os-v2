"use client";

interface Props {
  month: string;
  year: number;
  onPrevious: () => void;
  onNext: () => void;
}

export default function MonthNavigator({
  month,
  year,
  onPrevious,
  onNext,
}: Props) {
  return (
    <div className="flex items-center justify-between mb-6">
      <button
        onClick={onPrevious}
        className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
      >
        ◀ Previous
      </button>

      <h2 className="text-3xl font-bold">
        {month} {year}
      </h2>

      <button
        onClick={onNext}
        className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
      >
        Next ▶
      </button>
    </div>
  );
}
