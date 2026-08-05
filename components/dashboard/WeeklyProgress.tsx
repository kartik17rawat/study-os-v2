"use client";

import Card from "@/components/common/Card";

interface Props {
  hours: number[];
}

export default function WeeklyProgress({ hours }: Props) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const max = Math.max(...hours, 1);

  const totalHours = hours.reduce((sum, hour) => sum + hour, 0);

  const averageHours =
    totalHours === 0 ? 0 : (totalHours / hours.length).toFixed(1);

  const bestDayIndex = hours.indexOf(max);

  return (
    <Card
      title="📈 Weekly Study Progress"
      subtitle="Your study performance this week"
    >
      <div className="space-y-8">
        {/* Chart */}

        <div className="flex justify-between items-end h-64 gap-3">
          {hours.map((value, index) => (
            <div key={index} className="flex flex-col items-center flex-1">
              <span className="text-sm font-semibold text-gray-600 mb-2">
                {value}h
              </span>

              <div className="w-full bg-gray-100 rounded-full h-44 flex items-end overflow-hidden">
                <div
                  className="w-full rounded-full bg-gradient-to-t from-blue-600 via-indigo-500 to-purple-500 transition-all duration-700 hover:brightness-110"
                  style={{
                    height: `${(value / max) * 100}%`,
                  }}
                />
              </div>

              <span className="mt-3 font-medium text-gray-700">
                {days[index]}
              </span>
            </div>
          ))}
        </div>

        {/* Summary */}

        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-2xl bg-blue-50 p-5 text-center border border-blue-100">
            <div className="text-3xl">⏱</div>

            <p className="text-3xl font-bold text-blue-700 mt-2">
              {totalHours}h
            </p>

            <p className="text-sm text-gray-500">Total</p>
          </div>

          <div className="rounded-2xl bg-green-50 p-5 text-center border border-green-100">
            <div className="text-3xl">📊</div>

            <p className="text-3xl font-bold text-green-700 mt-2">
              {averageHours}h
            </p>

            <p className="text-sm text-gray-500">Average</p>
          </div>

          <div className="rounded-2xl bg-purple-50 p-5 text-center border border-purple-100">
            <div className="text-3xl">🏆</div>

            <p className="text-2xl font-bold text-purple-700 mt-2">
              {days[bestDayIndex]}
            </p>

            <p className="text-sm text-gray-500">Best Day</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
