"use client";

import Card from "@/components/common/Card";

interface Props {
  subjectProgress: {
    Physics: number;
    Chemistry: number;
    Maths: number;
  };
}

export default function SubjectProgress({
  subjectProgress,
}: Props) {
  const total =
    subjectProgress.Physics +
    subjectProgress.Chemistry +
    subjectProgress.Maths;

  const physics =
    total === 0
      ? 0
      : Math.round(
          (subjectProgress.Physics / total) * 100
        );

  const chemistry =
    total === 0
      ? 0
      : Math.round(
          (subjectProgress.Chemistry / total) * 100
        );

  const maths =
    total === 0
      ? 0
      : Math.round(
          (subjectProgress.Maths / total) * 100
        );

  const subjects = [
    {
      name: "Physics",
      value: physics,
      completed: subjectProgress.Physics,
      color: "bg-blue-600",
    },
    {
      name: "Chemistry",
      value: chemistry,
      completed: subjectProgress.Chemistry,
      color: "bg-green-600",
    },
    {
      name: "Mathematics",
      value: maths,
      completed: subjectProgress.Maths,
      color: "bg-red-600",
    },
  ];

  return (
    <Card title="Subject Progress">
      <div className="space-y-6">

        {subjects.map((subject) => (

          <div key={subject.name}>

            <div className="flex justify-between mb-2">

              <div>

                <span className="font-medium">
                  {subject.name}
                </span>

                <p className="text-xs text-gray-500">
                  {subject.completed} completed tasks
                </p>

              </div>

              <span className="font-semibold">
                {subject.value}%
              </span>

            </div>

            <div className="w-full bg-gray-200 h-3 rounded-full">

              <div
                className={`${subject.color} h-3 rounded-full transition-all duration-500`}
                style={{
                  width: `${subject.value}%`,
                }}
              />

            </div>

          </div>

        ))}

      </div>
    </Card>
  );
}