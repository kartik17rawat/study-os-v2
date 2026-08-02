"use client";

import Card from "@/components/common/Card";
import { TestStats as Stats } from "@/types/tests";

interface Props {
  stats: Stats;
}

export default function TestStats({
  stats,
}: Props) {
  return (
    <div className="grid md:grid-cols-4 gap-5">

      <Card>
        <p className="text-gray-500">Total Tests</p>
        <h2 className="text-4xl font-bold text-blue-600 mt-2">
          {stats.total}
        </h2>
      </Card>

      <Card>
        <p className="text-gray-500">Completed</p>
        <h2 className="text-4xl font-bold text-green-600 mt-2">
          {stats.completed}
        </h2>
      </Card>

      <Card>
        <p className="text-gray-500">Average %</p>
        <h2 className="text-4xl font-bold text-orange-600 mt-2">
          {stats.average}%
        </h2>
      </Card>

      <Card>
        <p className="text-gray-500">Highest %</p>
        <h2 className="text-4xl font-bold text-purple-600 mt-2">
          {stats.highest}%
        </h2>
      </Card>

    </div>
  );
}