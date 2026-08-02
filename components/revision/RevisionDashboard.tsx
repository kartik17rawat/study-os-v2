"use client";

import RevisionHeader from "./RevisionHeader";
import RevisionStats from "./RevisionStats";
import RevisionEditor from "./RevisionEditor";
import RevisionList from "./RevisionList";
import RevisionFilters from "./RevisionFilters";
import RevisionSearch from "./RevisionSearch";
import RevisionTimeline from "./RevisionTimeline";
import RevisionCalendar from "./RevisionCalendar";
import RevisionAnalytics from "./RevisionAnalytics";
import RevisionSummary from "./RevisionSummary";

import { useRevision } from "@/hooks/useRevision";

export default function RevisionDashboard() {
  const {
    filtered,
    stats,
    filter,
    setFilter,
    addRevision,
    deleteRevision,
    toggleRevision,
  } = useRevision();

  return (
    <div className="space-y-6">
      <RevisionHeader />

      <RevisionStats stats={stats} />

      <RevisionAnalytics completion={stats.completion} />

      <RevisionSummary
        completed={stats.completed}
        pending={stats.pending}
      />

      <RevisionSearch
        value={filter.search}
        onChange={(search) =>
          setFilter((prev) => ({
            ...prev,
            search,
          }))
        }
      />

      <RevisionFilters
        filter={filter}
        onChange={setFilter}
      />

      <RevisionEditor
        onSave={addRevision}
      />

      <RevisionTimeline />

      <RevisionCalendar />

      <RevisionList
        revisions={filtered}
        onToggle={toggleRevision}
        onDelete={deleteRevision}
      />
    </div>
  );
}