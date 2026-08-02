"use client";

import HistoryCard from "./HistoryCard";
import { HistoryRecord } from "@/types/history";

interface Props {
  records: HistoryRecord[];
}

export default function HistoryList({
  records,
}: Props) {

  return (

    <div className="space-y-4">

      {records.map(record => (

        <HistoryCard
          key={record.id}
          record={record}
        />

      ))}

    </div>

  );

}