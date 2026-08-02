"use client";

import Card from "@/components/common/Card";

interface Props {
  average: number;
}

export default function MasteryChart({
  average,
}: Props) {

  return (

    <Card title="Average Mastery">

      <div className="flex justify-center">

        <div className="w-40 h-40 rounded-full border-8 border-blue-600 flex items-center justify-center">

          <h2 className="text-4xl font-bold">

            {average}%

          </h2>

        </div>

      </div>

    </Card>

  );

}