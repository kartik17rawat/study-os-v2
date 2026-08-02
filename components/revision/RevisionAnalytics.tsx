"use client";

import Card from "@/components/common/Card";

interface Props {
  completion: number;
}

export default function RevisionAnalytics({
  completion,
}: Props) {
  return (
    <Card title="Analytics">

      <div className="flex flex-col items-center">

        <div className="w-40 h-40 rounded-full border-8 border-green-600 flex items-center justify-center">

          <h2 className="text-4xl font-bold">

            {completion}%

          </h2>

        </div>

        <p className="mt-5 text-gray-500">

          Revision Completion

        </p>

      </div>

    </Card>
  );
}