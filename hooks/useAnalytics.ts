"use client";

import { useMemo } from "react";
import { defaultAnalytics } from "@/utils/analytics";

export function useAnalytics() {
  const stats = useMemo(() => defaultAnalytics(), []);

  return {
    stats,
  };
}