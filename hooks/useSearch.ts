"use client";

import { useMemo, useState } from "react";

import { useTasks } from "@/hooks/useTasks";
import { useTests } from "@/hooks/useTests";
import { useRevisions } from "@/hooks/useRevisions";

import {
  globalSearch,
  SearchResult,
} from "@/utils/search";

export function useSearch() {
  const [query, setQuery] = useState("");

  const {
    tasks,
    loading: tasksLoading,
  } = useTasks();

  const {
    tests,
    loading: testsLoading,
  } = useTests();

  const {
    revisions,
    loading: revisionsLoading,
  } = useRevisions();

  const results: SearchResult[] = useMemo(() => {
    return globalSearch(
      query,
      tasks,
      tests,
      revisions
    );
  }, [
    query,
    tasks,
    tests,
    revisions,
  ]);

  return {
    query,
    setQuery,
    results,

    loading:
      tasksLoading ||
      testsLoading ||
      revisionsLoading,
  };
}