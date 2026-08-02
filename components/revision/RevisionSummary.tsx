"use client";

import Card from "@/components/common/Card";

interface Props {
  completed: number;
  pending: number;
}

export default function RevisionSummary({
  completed,
  pending,
}: Props) {

  return (

    <Card title="Summary">

      <div className="space-y-4">

        <div className="flex justify-between">

          <span>Completed</span>

          <b>{completed}</b>

        </div>

        <div className="flex justify-between">

          <span>Pending</span>

          <b>{pending}</b>

        </div>

        <div className="flex justify-between">

          <span>Total</span>

          <b>{completed + pending}</b>

        </div>

      </div>

    </Card>

  );

}