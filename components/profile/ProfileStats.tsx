"use client";

import Card from "@/components/common/Card";

export default function ProfileStats() {

  const stats = [
    {
      title: "Study Hours",
      value: "420",
    },
    {
      title: "Tasks",
      value: "1250",
    },
    {
      title: "Streak",
      value: "15 Days",
    },
    {
      title: "Productivity",
      value: "88%",
    },
  ];

  return (
    <Card title="Statistics">

      <div className="grid grid-cols-2 gap-4">

        {stats.map((item) => (

          <div
            key={item.title}
            className="rounded-lg border p-4 text-center"
          >

            <p className="text-gray-500 text-sm">
              {item.title}
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {item.value}
            </h2>

          </div>

        ))}

      </div>

    </Card>
  );
}