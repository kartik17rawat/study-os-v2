"use client";

import { HistoryRecord } from "@/types/history";
import HistoryCard from "./HistoryCard";
import EmptyState from "@/components/common/EmptyState";

interface Props {

  history: HistoryRecord[];

}

export default function HistoryTable({

  history,

}: Props) {

  if (
    history.length === 0
  ) {

    return (

      <EmptyState

        title="No History"

        description="No activity recorded yet."

      />

    );

  }

  return (

    <div className="space-y-5">

      {history.map(

        item => (

          <HistoryCard
  key={item.id}
  record={item}
/>

        )

      )}

    </div>

  );

}