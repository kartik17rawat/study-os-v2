"use client";

import { useMemo } from "react";

import { useRevision } from "@/hooks/useRevision";
import { useTests } from "@/hooks/useTests";

import { buildSmartRevisionQueue } from "@/lib/ai/revisionScheduler";

export function useSmartRevision() {
  const { revisions } = useRevision();
  const { tests } = useTests();

  const queue = useMemo(() => {
    return buildSmartRevisionQueue(
      revisions,
      tests
    );
  }, [revisions, tests]);

  return {
    queue,

    topPriority:
      queue.length > 0
        ? queue[0]
        : null,
  };
}