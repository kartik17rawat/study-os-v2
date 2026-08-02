"use client";

import Card from "@/components/common/Card";

interface Props {

  physics: number;

  chemistry: number;

  maths: number;

}

export default function SubjectProgress({

  physics,

  chemistry,

  maths,

}: Props) {

  const subjects = [

    {
      name: "Physics",
      value: physics,
      color: "bg-blue-600",
    },

    {
      name: "Chemistry",
      value: chemistry,
      color: "bg-green-600",
    },

    {
      name: "Mathematics",
      value: maths,
      color: "bg-red-600",
    },

  ];

  return (

    <Card title="Subject Progress">

      <div className="space-y-6">

        {subjects.map(subject => (

          <div key={subject.name}>

            <div className="flex justify-between mb-2">

              <span>

                {subject.name}

              </span>

              <span>

                {subject.value}%

              </span>

            </div>

            <div className="w-full bg-gray-200 h-3 rounded-full">

              <div

                className={`${subject.color} h-3 rounded-full`}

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