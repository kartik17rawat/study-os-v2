"use client";

import { useEffect, useMemo, useState } from "react";
import { Test, TestFilter } from "@/types/tests";
import { calculateTestStats } from "@/utils/tests";
import { loadTests, saveTests } from "@/utils/testStorage";

export function useTests() {

  const [tests, setTests] = useState<Test[]>([]);

  const [filter, setFilter] =
    useState<TestFilter>({
      search: "",
      subject: "",
      type: "",
    });

  useEffect(() => {
    setTests(loadTests());
  }, []);

  useEffect(() => {
    saveTests(tests);
  }, [tests]);

  function addTest(test: Test) {
    setTests(prev => [...prev, test]);
  }

  function deleteTest(id: string) {
    setTests(prev =>
      prev.filter(t => t.id !== id)
    );
  }

  const filtered = useMemo(() => {

    return tests.filter(test => {

      if (
        filter.search &&
        !test.title
          .toLowerCase()
          .includes(filter.search.toLowerCase())
      )
        return false;

      if (
        filter.subject &&
        test.subject !== filter.subject
      )
        return false;

      if (
        filter.type &&
        test.type !== filter.type
      )
        return false;

      return true;

    });

  }, [tests, filter]);

  const stats =
    calculateTestStats(tests);

  return {
    tests,
    filtered,
    stats,
    filter,
    setFilter,
    addTest,
    deleteTest,
  };

}