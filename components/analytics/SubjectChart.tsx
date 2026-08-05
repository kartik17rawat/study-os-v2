"use client";

import { useTasks } from "@/hooks/useTasks";

export default function SubjectChart() {
  const { tasks } = useTasks();

  const physics = tasks.filter((task) => task.subject === "Physics").length;

  const chemistry = tasks.filter((task) => task.subject === "Chemistry").length;

  const maths = tasks.filter((task) => task.subject === "Maths").length;

  const total = physics + chemistry + maths || 1;

  const subjects = [
    {
      name: "Physics",
      value: Math.round((physics / total) * 100),
      count: physics,
      color: "bg-blue-600",
    },
    {
      name: "Chemistry",
      value: Math.round((chemistry / total) * 100),
      count: chemistry,
      color: "bg-green-600",
    },
    {
      name: "Maths",
      value: Math.round((maths / total) * 100),
      count: maths,
      color: "bg-red-600",
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">🥧 Subject Distribution</h2>

      <div className="space-y-5">
        {subjects.map((subject) => (
          <div key={subject.name}>
            <div className="flex justify-between mb-2">
              <span>{subject.name}</span>

              <span>{subject.count} Tasks</span>
            </div>

            <div className="h-4 rounded-full bg-gray-200 overflow-hidden">
              <div
                className={`${subject.color} h-full rounded-full`}
                style={{
                  width: `${subject.value}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
