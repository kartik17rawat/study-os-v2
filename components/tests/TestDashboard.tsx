"use client";
import TestHeader from "./TestHeader";
import TestStats from "./TestStats";
import TestEditor from "./TestEditor";
import TestList from "./TestList";
import TestFilters from "./TestFilters";
import TestSearch from "./TestSearch";
import TestAnalytics from "./TestAnalytics";
import TestCalendar from "./TestCalendar";
import TestSummary from "./TestSummary";
import TestHistory from "./TestHistory";

import { useTests } from "@/hooks/useTests";

export default function TestDashboard() {

  const {
    filtered,
    stats,
    filter,
    setFilter,
    addTest,
    deleteTest,
  } = useTests();

  return (

    <div className="space-y-6">

      <TestHeader />

      <TestStats
        stats={stats}
      />

      <TestAnalytics
        average={stats.average}
        highest={stats.highest}
      />

      <TestSummary
        total={stats.total}
        completed={stats.completed}
      />

      <TestSearch
        value={filter.search}
        onChange={(search) =>
          setFilter({
            ...filter,
            search,
          })
        }
      />

      <TestFilters
        filter={filter}
        onChange={setFilter}
      />

      <TestEditor
        onSave={addTest}
      />

      <TestCalendar />

      <TestHistory />

      <TestList
        tests={filtered}
        onDelete={deleteTest}
      />

    </div>

  );

}