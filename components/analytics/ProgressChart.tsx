"use client";

import { WeeklyStudy } from "@/types/analytics";

interface Props {
  weekly: WeeklyStudy[];
}

export default function ProgressChart({
  weekly,
}: Props) {

  return (

    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-6">
        Weekly Progress
      </h2>

      <div className="flex justify-between items-end h-56 gap-3">

        {weekly.length === 0 ? (

          <div className="w-full text-center text-gray-500">
            No Data Available
          </div>

        ) : (

          weekly.map((day) => (

            <div
              key={day.day}
              className="flex flex-col items-center flex-1"
            >

              <div
                className="w-10 bg-blue-600 rounded-t-lg transition-all"
                style={{
                  height: `${Math.max(day.hours * 12, 8)}px`,
                }}
              />

              <span className="mt-2 text-sm font-medium">
                {day.day}
              </span>

              <span className="text-xs text-gray-500">
                {day.hours} hrs
              </span>

            </div>

          ))

        )}

      </div>

    </div>

  );

}