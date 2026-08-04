import { RevisionPayload } from "@/types/revision";

function getAuthHeaders() {
  const token = localStorage.getItem("studyos_token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export const revisionService = {
  async getRevisions() {
    const res = await fetch("/api/revisions", {
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to fetch revisions");
    }

    return res.json();
  },

  async createRevision(
    revision: RevisionPayload
  ) {
    const res = await fetch("/api/revisions", {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(revision),
    });

    if (!res.ok) {
      throw new Error("Failed to create revision");
    }

    return res.json();
  },

  async updateRevision(
    id: string,
    revision: Partial<RevisionPayload>
  ) {
    const res = await fetch(
      `/api/revisions/${id}`,
      {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(revision),
      }
    );

    if (!res.ok) {
      throw new Error("Failed to update revision");
    }

    return res.json();
  },

  async deleteRevision(id: string) {
    const res = await fetch(
      `/api/revisions/${id}`,
      {
        method: "DELETE",
        headers: getAuthHeaders(),
      }
    );

    if (!res.ok) {
      throw new Error("Failed to delete revision");
    }

    return res.json();
  },
};