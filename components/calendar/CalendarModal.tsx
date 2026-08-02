"use client";

import { DailyRecord } from "@/types/dailyRecord";

interface Props {
  open: boolean;
  onClose: () => void;
  date: string;
  record?: DailyRecord;
}

export default function CalendarModal({
  open,
  onClose,
  date,
  record,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      <div className="w-[700px] max-w-[95%] rounded-2xl bg-white shadow-2xl p-8">

        <div className="flex justify-between items-center">

          <h2 className="text-3xl font-bold">
            📅 {date}
          </h2>

          <button
            onClick={onClose}
            className="text-3xl font-bold hover:text-red-600"
          >
            ✕
          </button>

        </div>

        <hr className="my-5" />

        {record ? (
          <div className="space-y-5">

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-xl bg-green-100 p-4">
                <h3 className="font-bold">
                  ✅ Completed
                </h3>

                <p className="text-3xl">
                  {record.completedTasks}
                </p>
              </div>

              <div className="rounded-xl bg-red-100 p-4">
                <h3 className="font-bold">
                  ⏳ Pending
                </h3>

                <p className="text-3xl">
                  {record.pendingTasks}
                </p>
              </div>

            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-xl bg-blue-100 p-4">
                <h3 className="font-bold">
                  📈 Completion
                </h3>

                <p className="text-3xl">
                  {record.completionPercentage}%
                </p>
              </div>

              <div className="rounded-xl bg-yellow-100 p-4">
                <h3 className="font-bold">
                  ⏱ Study Time
                </h3>

                <p className="text-3xl">
                  {record.actualMinutes} min
                </p>
              </div>

            </div>

            <div className="rounded-xl bg-gray-100 p-5">

              <h3 className="font-bold mb-2">
                😊 Mood
              </h3>

              <p>{record.mood}</p>

            </div>

            <div className="rounded-xl bg-gray-100 p-5">

              <h3 className="font-bold mb-2">
                💭 Reflection
              </h3>

              <p>{record.reflection}</p>

            </div>

            <div className="rounded-xl bg-gray-100 p-5">

              <h3 className="font-bold mb-2">
                📋 Tomorrow Plan
              </h3>

              <p>{record.tomorrowPlan}</p>

            </div>

          </div>
        ) : (
          <div className="text-center py-16">

            <h2 className="text-2xl font-bold">
              No Record Found
            </h2>

            <p className="text-gray-500 mt-3">
              No study data is available for this day.
            </p>

          </div>
        )}

      </div>

    </div>
  );
}