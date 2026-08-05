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
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
      {stats.map((stat) => (
        <Card
          key={stat.title}
          className={`bg-gradient-to-br ${stat.color} text-white shadow-lg rounded-3xl hover:scale-[1.02] transition-all duration-300`}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white/80 text-sm">{stat.title}</p>

              <h2 className="text-3xl font-bold mt-3">{stat.value}</h2>
            </div>

            <div className="text-5xl">{stat.icon}</div>
          </div>
        </Card>
      ))}
    </div>
  );
}
