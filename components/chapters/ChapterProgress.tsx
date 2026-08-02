"use client";

import Card from "@/components/common/Card";

interface Props {
  completed: number;
  total: number;
}

export default function ChapterProgress({
  completed,
  total,
}: Props) {

  const percent =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  return (
    <Card title="Overall Progress">

      <div className="w-full bg-gray-200 rounded-full h-4">

        <div
          className="bg-green-600 h-4 rounded-full"
          style={{
            width: `${percent}%`,
          }}
        />

      </div>

      <h2 className="text-4xl font-bold mt-6">

        {percent}%

      </h2>

    </Card>
  );

}