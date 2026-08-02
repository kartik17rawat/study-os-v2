"use client";

interface Props {
  day: number;
  selected: boolean;
  onClick: () => void;
}

export default function CalendarDay({
  day,
  selected,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className={`h-24 rounded-xl border transition-all flex flex-col justify-center items-center

      ${
        selected
          ? "bg-blue-600 text-white"
          : "bg-white hover:bg-blue-100"
      }`}
    >
      <span className="text-xl font-bold">
        {day}
      </span>
    </button>
  );
}