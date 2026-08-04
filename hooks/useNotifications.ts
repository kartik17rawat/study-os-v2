"use client";

import { useMemo } from "react";

import { useTasks } from "@/hooks/useTasks";
import { useTests } from "@/hooks/useTests";
import { useRevision } from "@/hooks/useRevision";

import { generateNotifications } from "@/utils/notifications";

export function useNotifications() {
  const { tasks } = useTasks();

  const { tests } = useTests();

  const { revisions } = useRevision();

  const notifications = useMemo(() => {
    return generateNotifications(
      tasks,
      tests,
      revisions
    );
  }, [tasks, tests, revisions]);

  return {
    notifications,

    unreadCount: notifications.filter(
      (n) => !n.read
    ).length,
  };
}