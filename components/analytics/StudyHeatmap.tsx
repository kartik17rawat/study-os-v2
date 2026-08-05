"use client";

import { useMemo } from "react";
import { useTasks } from "@/hooks/useTasks";

export default function StudyHeatmap() {
  const { tasks } = useTasks();

  const heatmap = useMemo(() => {
    const map = new Map<string, number>();

    tasks.forEach((task) => {
      const date = new Date(task.dueDate).toISOString().split("T")[0];

      map.set(date, (map.get(date) ?? 0) + 1);
    });

    return Array.from(map.entries()).map(([date, value]) => ({
      date,
      value,
    }));
  }, [tasks]);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">🔥 Study Heatmap</h2>

      {heatmap.length === 0 ? (
        <p className="text-gray-500">No study data available.</p>
      ) : (
        <div className="grid grid-cols-7 gap-3">
          {heatmap.map((item) => (
            <div
              key={item.date}
              className={`
                h-12
                rounded-lg
                flex
                items-center
                justify-center
                text-white
                text-xs
                font-bold

                ${
                  item.value >= 5
                    ? "bg-green-700"
                    : item.value >= 3
                      ? "bg-green-500"
                      : "bg-green-300"
                }
              `}
              title={`${item.date} : ${item.value} task(s)`}
            >
              {item.value}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
