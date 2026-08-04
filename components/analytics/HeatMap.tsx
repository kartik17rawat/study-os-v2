"use client";

interface Props {
  weeklyStudyHours: number[];
}

export default function HeatMap({
  weeklyStudyHours,
}: Props) {
  const days = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];

  function getColor(hours: number) {
    if (hours === 0) return "bg-gray-200";
    if (hours <= 2) return "bg-green-200";
    if (hours <= 4) return "bg-green-400";
    if (hours <= 6) return "bg-green-600";
    return "bg-green-800";
  }

  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-6">
        🔥 Weekly Heatmap
      </h2>

      <div className="grid grid-cols-7 gap-4">

        {days.map((day, index) => (
          <div
            key={day}
            className="flex flex-col items-center"
          >
            <div
              className={`w-14 h-14 rounded-lg ${getColor(
                weeklyStudyHours[index] ?? 0
              )}`}
            />

            <span className="mt-2 text-sm font-medium">
              {day}
            </span>

            <span className="text-xs text-gray-500">
              {weeklyStudyHours[index] ?? 0}h
            </span>
          </div>
        ))}

      </div>

    </div>
  );
}