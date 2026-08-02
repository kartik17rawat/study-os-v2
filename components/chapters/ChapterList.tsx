"use client";

import EmptyState from "@/components/common/EmptyState";
import ChapterCard from "./ChapterCard";
import { Chapter } from "@/types/chapters";

interface Props {

  chapters: Chapter[];

  onDelete: (id: string) => void;

}

export default function ChapterList({

  chapters,

  onDelete,

}: Props) {

  if (chapters.length === 0) {

    return (

      <EmptyState

        title="No Chapters"

        description="Create your first chapter."

      />

    );

  }

  return (

    <div className="space-y-5">

      {chapters.map(chapter => (

        <ChapterCard

          key={chapter.id}

          chapter={chapter}

          onDelete={onDelete}

        />

      ))}

    </div>

  );

}