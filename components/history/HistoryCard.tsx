"use client";

import Card from "@/components/common/Card";
import { HistoryRecord } from "@/types/history";

interface Props {
  record: HistoryRecord;
}

export default function HistoryCard({
  record,
}: Props) {

  return (

    <Card>

      <h2 className="text-xl font-bold">
        {record.date}
      </h2>

      <p>
        Study Hours:
        {" "}
        {record.studyHours}
      </p>

      <p>
        Productivity:
        {" "}
        {record.productivity}%
      </p>

    </Card>

  );

}