"use client";

import Card from "@/components/common/Card";

export default function AnalyticsDashboard() {
  const stats = [
    {
      title: "Study Hours",
      value: "42 hrs",
      color: "text-blue-600",
    },
    {
      title: "Tasks Completed",
      value: "156",
      color: "text-green-600",
    },
    {
      title: "Productivity",
      value: "87%",
      color: "text-purple-600",
    },
    {
      title: "Current Streak",
      value: "12 Days",
      color: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-6">

      <Card title="Analytics Dashboard">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

          {stats.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border p-5 bg-white"
            >
              <p className="text-gray-500 text-sm">
                {item.title}
              </p>

              <h2
                className={`text-3xl font-bold mt-2 ${item.color}`}
              >
                {item.value}
              </h2>
            </div>
          ))}

        </div>

      </Card>

      <Card title="Weekly Performance">

        <div className="h-56 flex items-center justify-center text-gray-500">

          Weekly Study Chart (Coming Soon)

        </div>

      </Card>

      <Card title="Subject Analysis">

        <div className="grid grid-cols-3 gap-4">

          <div className="rounded-lg bg-blue-50 p-4 text-center">
            <p className="text-sm text-gray-600">
              Physics
            </p>

            <h3 className="text-2xl font-bold text-blue-600">
              82%
            </h3>
          </div>

          <div className="rounded-lg bg-green-50 p-4 text-center">
            <p className="text-sm text-gray-600">
              Chemistry
            </p>

            <h3 className="text-2xl font-bold text-green-600">
              78%
            </h3>
          </div>

          <div className="rounded-lg bg-purple-50 p-4 text-center">
            <p className="text-sm text-gray-600">
              Maths
            </p>

            <h3 className="text-2xl font-bold text-purple-600">
              91%
            </h3>
          </div>

        </div>

      </Card>

    </div>
  );
}