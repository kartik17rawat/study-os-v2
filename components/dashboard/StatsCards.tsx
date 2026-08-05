"use client";

import Card from "@/components/common/Card";

interface Props {
  total: number;
  completed: number;
  pending: number;
}

export default function StatsCards({ total, completed, pending }: Props) {
  const completion = total === 0 ? 0 : Math.round((completed / total) * 100);

  const stats = [
    {
      title: "Today's Tasks",
      value: total,
      icon: "📚",
      text: "text-blue-700",
      bg: "from-blue-50 to-blue-100",
      border: "border-blue-200",
    },
    {
      title: "Completed",
      value: completed,
      icon: "✅",
      text: "text-green-700",
      bg: "from-green-50 to-green-100",
      border: "border-green-200",
    },
    {
      title: "Pending",
      value: pending,
      icon: "⏳",
      text: "text-orange-700",
      bg: "from-orange-50 to-orange-100",
      border: "border-orange-200",
    },
    {
      title: "Completion",
      value: `${completion}%`,
      icon: "🎯",
      text: "text-purple-700",
      bg: "from-purple-50 to-purple-100",
      border: "border-purple-200",
    },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <Card
          key={item.title}
          className={`bg-gradient-to-br ${item.bg} border ${item.border} shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{item.title}</p>

              <h2 className={`mt-3 text-4xl font-extrabold ${item.text}`}>
                {item.value}
              </h2>
            </div>

            <div className="text-5xl">{item.icon}</div>
          </div>
        </Card>
      ))}
    </div>
  );
}
