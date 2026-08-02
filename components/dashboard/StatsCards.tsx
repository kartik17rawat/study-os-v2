"use client";

import Card from "@/components/common/Card";

interface Props {

  total: number;

  completed: number;

  pending: number;

}

export default function StatsCards({

  total,

  completed,

  pending,

}: Props) {

  const stats = [

    {

      title: "Today's Tasks",

      value: total,

      color: "text-blue-600",

    },

    {

      title: "Completed",

      value: completed,

      color: "text-green-600",

    },

    {

      title: "Pending",

      value: pending,

      color: "text-red-600",

    },

  ];

  return (

    <div className="grid md:grid-cols-3 gap-5">

      {stats.map((item) => (

        <Card key={item.title}>

          <p className="text-gray-500">

            {item.title}

          </p>

          <h2
            className={`text-4xl font-bold mt-3 ${item.color}`}
          >

            {item.value}

          </h2>

        </Card>

      ))}

    </div>

  );

}