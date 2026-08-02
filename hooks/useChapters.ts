"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Chapter,
  ChapterFilter,
} from "@/types/chapters";

import {
  calculateChapterStats,
} from "@/utils/chapters";

import {
  loadChapters,
  saveChapters,
} from "@/utils/chapterStorage";

export function useChapters() {

  const [
    chapters,
    setChapters,
  ] = useState<Chapter[]>([]);

  const [
    filter,
    setFilter,
  ] =
    useState<ChapterFilter>({
      search: "",
      subject: "",
      status: "",
    });

  useEffect(() => {
    setChapters(loadChapters());
  }, []);

  useEffect(() => {
    saveChapters(chapters);
  }, [chapters]);

  function addChapter(
    chapter: Chapter
  ) {
    setChapters(prev => [
      ...prev,
      chapter,
    ]);
  }

  function deleteChapter(
    id: string
  ) {
    setChapters(prev =>
      prev.filter(
        c => c.id !== id
      )
    );
  }

  const filtered =
    useMemo(() => {

      return chapters.filter(
        chapter => {

          if (
            filter.search &&
            !chapter.name
              .toLowerCase()
              .includes(
                filter.search.toLowerCase()
              )
          )
            return false;

          if (
            filter.subject &&
            chapter.subject !==
              filter.subject
          )
            return false;

          if (
            filter.status &&
            chapter.status !==
              filter.status
          )
            return false;

          return true;

        }
      );

    }, [
      chapters,
      filter,
    ]);

  const stats =
    calculateChapterStats(
      chapters
    );

  return {

    chapters,

    filtered,

    stats,

    filter,

    setFilter,

    addChapter,

    deleteChapter,

  };

}