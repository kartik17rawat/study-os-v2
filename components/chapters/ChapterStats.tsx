"use client";

import Card from "@/components/common/Card";
import { ChapterStats as Stats } from "@/types/chapters";

interface Props {
  stats: Stats;
}

export default function ChapterStats({
  stats,
}: Props) {
  return (
    <div className="grid md:grid-cols-4 gap-5">

      <Card>
        <p className="text-gray-500">
          Total
        </p>

        <h2 className="text-4xl font-bold text-blue-600 mt-2">
          {stats.total}
        </h2>
      </Card>

      <Card>
        <p className="text-gray-500">
          Completed
        </p>

        <h2 className="text-4xl font-bold text-green-600 mt-2">
          {stats.completed}
        </h2>
      </Card>

      <Card>
        <p className="text-gray-500">
          In Progress
        </p>

        <h2 className="text-4xl font-bold text-orange-600 mt-2">
          {stats.inProgress}
        </h2>
      </Card>

      <Card>
        <p className="text-gray-500">
          Pending
        </p>

        <h2 className="text-4xl font-bold text-red-600 mt-2">
          {stats.pending}
        </h2>
      </Card>

    </div>
  );
}