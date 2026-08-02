"use client";

import { SubjectAnalytics } from "@/types/analytics";

interface Props {
  subjects: SubjectAnalytics[];
}

export default function SubjectChart({
  subjects,
}: Props) {
  if (subjects.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">
          Subject Performance
        </h2>

        <p className="text-gray-500">
          No Data Available
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">
        Subject Performance
      </h2>

      <div className="space-y-6">
        {subjects.map((subject) => {
          const percentage =
            subject.hours === 0
              ? 0
              : Math.min(
                  100,
                  Math.round(
                    (subject.completed / subject.hours) * 100
                  )
                );

          return (
            <div key={subject.subject}>
              <div className="flex justify-between mb-2">
                <span className="font-medium">
                  {subject.subject}
                </span>

                <span>{percentage}%</span>
              </div>

              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-3 rounded-full bg-blue-600 transition-all"
                  style={{
                    width: `${percentage}%`,
                  }}
                />
              </div>

              <div className="mt-2 text-sm text-gray-500 flex justify-between">
                <span>
                  Hours: {subject.hours}
                </span>

                <span>
                  Completed: {subject.completed}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}