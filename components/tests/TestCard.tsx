"use client";

import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import { Test } from "@/types/tests";

interface Props {
  test: Test;
  onDelete: (id: string) => void;
}

export default function TestCard({
  test,
  onDelete,
}: Props) {

  return (

    <Card>

      <div className="flex justify-between">

        <div>

          <h2 className="text-xl font-bold">

            {test.title}

          </h2>

          <p className="text-gray-500">

            {test.subject}

          </p>

          <p className="text-gray-500">

            {test.chapter}

          </p>

        </div>

        <div className="text-right">

          <h2 className="text-3xl font-bold text-blue-600">

            {test.percentage}%

          </h2>

        </div>

      </div>

      <div className="mt-6">

        <Button
          variant="danger"
          onClick={() => onDelete(test.id)}
        >
          Delete
        </Button>

      </div>

    </Card>

  );

}