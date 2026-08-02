"use client";

import Card from "@/components/common/Card";

interface Props {
  average: number;
  highest: number;
}

export default function TestAnalytics({
  average,
  highest,
}: Props) {
  return (
    <Card title="Performance Analytics">
      <div className="space-y-5">

        <div>
          <p className="text-gray-500">
            Average Score
          </p>

          <h2 className="text-4xl font-bold text-blue-600">
            {average}%
          </h2>
        </div>

        <div>
          <p className="text-gray-500">
            Highest Score
          </p>

          <h2 className="text-4xl font-bold text-green-600">
            {highest}%
          </h2>
        </div>

      </div>
    </Card>
  );
}