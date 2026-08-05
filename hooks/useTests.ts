"use client";

import {
  useEffect,
  useState,
  useCallback,
} from "react";

import { useAuth } from "@/context/AuthContext";
import { testService } from "@/services/testService";

import {
  Test,
  TestPayload,
} from "@/types/test";

export function useTests() {
  const { token } = useAuth();

  const [tests, setTests] =
    useState<Test[]>([]);

  const [loading, setLoading] =
    useState(true);

  const fetchTests = useCallback(
    async () => {
      if (!token) {
        setTests([]);
        setLoading(false);
        return;
      }

      try {
        const data =
          await testService.getTests();

        setTests(data);
      } catch (error) {
        console.error(
          "Fetch Tests Error:",
          error
        );
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  async function createTest(
    test: TestPayload
  ) {
    try {
      await testService.createTest(test);

      await fetchTests();
    } catch (error) {
      console.error(
        "Create Test Error:",
        error
      );
    }
  }

  async function updateTest(
    id: string,
    test: Partial<TestPayload>
  ) {
    try {
      await testService.updateTest(
        id,
        test
      );

      await fetchTests();
    } catch (error) {
      console.error(
        "Update Test Error:",
        error
      );
    }
  }

  async function deleteTest(
    id: string
  ) {
    try {
      await testService.deleteTest(id);

      await fetchTests();
    } catch (error) {
      console.error(
        "Delete Test Error:",
        error
      );
    }
  }

  useEffect(() => {
    fetchTests();
  }, [fetchTests]);

  return {
    tests,
    loading,
    fetchTests,
    createTest,
    updateTest,
    deleteTest,
  };
}
