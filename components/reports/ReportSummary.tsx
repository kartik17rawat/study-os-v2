"use client";

import Card from "@/components/common/Card";

export default function ReportSummary() {
  const cards = [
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
      title: "Streak",
      value: "12 Days",
      color: "text-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

      {cards.map((card) => (
        <Card key={card.title}>
          <p className="text-gray-500">
            {card.title}
          </p>

          <h2
            className={`text-3xl font-bold mt-2 ${card.color}`}
          >
            {card.value}
          </h2>
        </Card>
      ))}

    </div>
  );
}