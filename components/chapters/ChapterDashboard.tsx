"use client";

import { useState } from "react";

import ChapterHeader from "./ChapterHeader";
import ChapterStats from "./ChapterStats";
import ChapterEditor from "./ChapterEditor";
import ChapterList from "./ChapterList";
import ChapterSearch from "./ChapterSearch";
import ChapterFilters from "./ChapterFilters";
import ChapterProgress from "./ChapterProgress";
import ChapterDetails from "./ChapterDetails";
import ChapterTimeline from "./ChapterTimeline";
import MasteryChart from "./MasteryChart";

import { Chapter } from "@/types/chapters";
import { useChapters } from "@/hooks/useChapters";

export default function ChapterDashboard() {
  const {
    filtered,
    stats,
    filter,
    setFilter,
    addChapter,
    deleteChapter,
  } = useChapters();

  const [selected, setSelected] =
    useState<Chapter | null>(null);

  const average =
    filtered.length === 0
      ? 0
      : Math.round(
          filtered.reduce(
            (sum, chapter) =>
              sum + chapter.mastery,
            0
          ) / filtered.length
        );

  return (
    <div className="space-y-6">

      <ChapterHeader />

      <ChapterStats
        stats={stats}
      />

      <ChapterProgress
        completed={stats.completed}
        total={stats.total}
      />

      <MasteryChart
        average={average}
      />

      <ChapterSearch
        value={filter.search}
        onChange={(search) =>
          setFilter({
            ...filter,
            search,
          })
        }
      />

      <ChapterFilters
        filter={filter}
        onChange={setFilter}
      />

      <ChapterEditor
        onSave={addChapter}
      />

      <ChapterTimeline />

      <ChapterList
        chapters={filtered}
        onDelete={deleteChapter}
      />

      <ChapterDetails
        chapter={selected}
        onClose={() =>
          setSelected(null)
        }
      />

    </div>
  );
}