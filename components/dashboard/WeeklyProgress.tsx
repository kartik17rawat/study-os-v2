"use client";

import Card from "@/components/common/Card";

interface Props {

  hours: number[];

}

export default function WeeklyProgress({

  hours,

}: Props) {

  const days = [

    "Mon",

    "Tue",

    "Wed",

    "Thu",

    "Fri",

    "Sat",

    "Sun",

  ];

  const max =

    Math.max(...hours, 1);

  return (

    <Card title="Weekly Study Hours">

      <div className="flex justify-between items-end h-56">

        {hours.map(

          (value, index) => (

            <div

              key={index}

              className="flex flex-col items-center"

            >

              <div

                className="bg-blue-600 rounded-t-md w-10"

                style={{

                  height: `${
                    (value /
                      max) *
                    180
                  }px`,
                }}

              />

              <span className="mt-3 text-sm">

                {days[index]}

              </span>

            </div>

          )

        )}

      </div>

    </Card>

  );

}