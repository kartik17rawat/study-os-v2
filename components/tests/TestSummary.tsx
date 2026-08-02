"use client";

import Card from "@/components/common/Card";

interface Props {
  total: number;
  completed: number;
}

export default function TestSummary({
  total,
  completed,
}: Props) {

  return (

    <Card title="Summary">

      <div className="space-y-4">

        <div className="flex justify-between">

          <span>Total Tests</span>

          <b>{total}</b>

        </div>

        <div className="flex justify-between">

          <span>Completed</span>

          <b>{completed}</b>

        </div>

        <div className="flex justify-between">

          <span>Pending</span>

          <b>{total - completed}</b>

        </div>

      </div>

    </Card>

  );

}