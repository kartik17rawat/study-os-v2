"use client";

import Card from "@/components/common/Card";

interface Props {
  total: number;
  completed: number;
  pending: number;
  highPriority: number;
  estimatedMinutes: number;
}

export default function PlannerStats({
  total,
  completed,
  pending,
  highPriority,
  estimatedMinutes,
}: Props) {
  const hours = Math.floor(estimatedMinutes / 60);
  const minutes = estimatedMinutes % 60;

  const stats = [
    {
      title: "Total Tasks",
      value: total,
      icon: "📚",
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Completed",
      value: completed,
      icon: "✅",
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "Pending",
      value: pending,
      icon: "⏳",
      color: "from-orange-500 to-yellow-500",
    },
    {
      title: "High Priority",
      value: highPriority,
      icon: "🔴",
      color: "from-red-500 to-pink-600",
    },
    {
      title: "Study Time",
      value: `${hours}h ${minutes}m`,
      icon: "⏱",
      color: "from-purple-500 to-indigo-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">
      {stats.map((stat) => (
        <Card
          key={stat.title}
          className={`w-full bg-gradient-to-br ${stat.color} text-white rounded-3xl shadow-lg hover:shadow-xl transition-transform hover:scale-[1.02]`}
        >
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-sm opacity-90">{stat.title}</p>

              <h2 className="mt-2 text-3xl font-bold break-words">
                {stat.value}
              </h2>
            </div>

            <div className="text-5xl flex-shrink-0">
              {stat.icon}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
