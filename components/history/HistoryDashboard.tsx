"use client";

import { useState } from "react";

import HistoryHeader from "./HistoryHeader";
import HistorySearch from "./HistorySearch";
import HistoryList from "./HistoryList";

import { useHistory } from "@/hooks/useHistory";

export default function HistoryDashboard() {

  const { records } =
    useHistory();

  const [
    search,
    setSearch,
  ] = useState("");

  const filtered =
    records.filter(record =>
      record.date
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <div className="space-y-6">

      <HistoryHeader />

      <HistorySearch
        value={search}
        onChange={setSearch}
      />

      <HistoryList
        records={filtered}
      />

    </div>

  );

}