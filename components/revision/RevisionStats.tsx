"use client";

import Card from "@/components/common/Card";
import { RevisionStats as Stats } from "@/types/revision";

interface Props {
  stats: Stats;
}

export default function RevisionStats({
  stats,
}: Props) {

  const cards = [

    {
      title: "Total",
      value: stats.total,
      color: "text-blue-600",
    },

    {
      title: "Completed",
      value: stats.completed,
      color: "text-green-600",
    },

    {
      title: "Pending",
      value: stats.pending,
      color: "text-red-600",
    },

    {
      title: "Progress",
      value: `${stats.completion}%`,
      color: "text-purple-600",
    },

  ];

  return (

    <div className="grid md:grid-cols-4 gap-5">

      {cards.map(card => (

        <Card key={card.title}>

          <p className="text-gray-500">

            {card.title}

          </p>

          <h2
            className={`text-4xl font-bold mt-3 ${card.color}`}
          >

            {card.value}

          </h2>

        </Card>

      ))}

    </div>

  );

}