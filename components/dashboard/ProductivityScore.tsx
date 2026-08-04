"use client";

import { useProductivity } from "@/hooks/useProductivity";

export default function ProductivityScore() {
  const {
    productivity,
    loading,
  } = useProductivity();

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow border p-6">
        <h2 className="text-xl font-bold">
          Loading Productivity...
        </h2>
      </div>
    );
  }

  const items = [
    {
      label: "Tasks",
      value: productivity.taskScore,
      max: 35,
      color: "bg-blue-600",
    },
    {
      label: "Revisions",
      value: productivity.revisionScore,
      max: 20,
      color: "bg-green-600",
    },
    {
      label: "Tests",
      value: productivity.testScore,
      max: 15,
      color: "bg-purple-600",
    },
    {
      label: "Study Time",
      value: productivity.studyScore,
      max: 20,
      color: "bg-orange-600",
    },
    {
      label: "Goals",
      value: productivity.goalScore,
      max: 10,
      color: "bg-pink-600",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            📊 Productivity Score
          </h2>

          <p className="text-gray-500">
            Today's performance
          </p>

        </div>

        <div className="text-5xl">
          🚀
        </div>

      </div>

      <div className="flex justify-center mb-8">

        <div className="relative w-40 h-40">

          <div className="absolute inset-0 rounded-full border-8 border-gray-200"></div>

          <div
            className="absolute inset-0 rounded-full border-8 border-blue-600"
            style={{
              clipPath: `inset(${100 - productivity.score}% 0 0 0)`,
            }}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <span className="text-4xl font-bold text-blue-700">
              {productivity.score}
            </span>

            <span className="text-gray-500">
              /100
            </span>

          </div>

        </div>

      </div>

      <div className="space-y-5">

        {items.map((item) => {

          const percent =
            Math.round(
              (item.value / item.max) * 100
            );

          return (

            <div key={item.label}>

              <div className="flex justify-between mb-2">

                <span className="font-medium">
                  {item.label}
                </span>

                <span>
                  {item.value}/{item.max}
                </span>

              </div>

              <div className="w-full bg-gray-200 h-3 rounded-full">

                <div
                  className={`${item.color} h-3 rounded-full transition-all duration-700`}
                  style={{
                    width: `${percent}%`,
                  }}
                />

              </div>

            </div>

          );
        })}

      </div>

      <div className="mt-8 rounded-xl bg-blue-50 border border-blue-200 p-5">

        <p className="text-center text-blue-700 font-semibold">
          {productivity.message}
        </p>

      </div>

    </div>
  );
}