import { TestPayload } from "@/types/test";

function getAuthHeaders() {
  const token = localStorage.getItem("studyos_token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export const testService = {
  async getTests() {
    const res = await fetch("/api/tests", {
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to fetch tests");
    }

    return res.json();
  },

  async createTest(test: TestPayload) {
    const res = await fetch("/api/tests", {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(test),
    });

    if (!res.ok) {
      throw new Error("Failed to create test");
    }

    return res.json();
  },

  async updateTest(
    id: string,
    test: Partial<TestPayload>
  ) {
    const res = await fetch(`/api/tests/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(test),
    });

    if (!res.ok) {
      throw new Error("Failed to update test");
    }

    return res.json();
  },

  async deleteTest(id: string) {
    const res = await fetch(`/api/tests/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to delete test");
    }

    return res.json();
  },
};