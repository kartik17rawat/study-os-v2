"use client";

import Card from "@/components/common/Card";

interface Props {
  subjectProgress: {
    Physics: number;
    Chemistry: number;
    Maths: number;
  };
}

export default function SubjectProgress({ subjectProgress }: Props) {
  const total =
    subjectProgress.Physics + subjectProgress.Chemistry + subjectProgress.Maths;

  const subjects = [
    {
      name: "Physics",
      icon: "⚛️",
      completed: subjectProgress.Physics,
      percent:
        total === 0 ? 0 : Math.round((subjectProgress.Physics / total) * 100),
      color: "from-blue-500 to-indigo-600",
      bg: "bg-blue-50",
      text: "text-blue-700",
    },
    {
      name: "Chemistry",
      icon: "🧪",
      completed: subjectProgress.Chemistry,
      percent:
        total === 0 ? 0 : Math.round((subjectProgress.Chemistry / total) * 100),
      color: "from-green-500 to-emerald-600",
      bg: "bg-green-50",
      text: "text-green-700",
    },
    {
      name: "Mathematics",
      icon: "📐",
      completed: subjectProgress.Maths,
      percent:
        total === 0 ? 0 : Math.round((subjectProgress.Maths / total) * 100),
      color: "from-red-500 to-pink-600",
      bg: "bg-red-50",
      text: "text-red-700",
    },
  ];

  return (
    <Card
      title="📚 Subject Progress"
      subtitle="Track your performance in each subject"
    >
      <div className="space-y-6">
        {subjects.map((subject) => (
          <div
            key={subject.name}
            className={`rounded-2xl border ${subject.bg} p-5 shadow-sm hover:shadow-md transition-all duration-300`}
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="text-4xl">{subject.icon}</div>

                <div>
                  <h3 className={`text-lg font-bold ${subject.text}`}>
                    {subject.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {subject.completed} completed tasks
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className={`text-3xl font-bold ${subject.text}`}>
                  {subject.percent}%
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>Progress</span>

                <span>{subject.percent}%</span>
              </div>

              <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${subject.color} transition-all duration-700`}
                  style={{
                    width: `${subject.percent}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
