"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";
import { revisionService } from "@/services/revisionService";

import {
  Revision,
  RevisionPayload,
} from "@/types/revision";

export function useRevisions() {
  const { token } = useAuth();

  const [revisions, setRevisions] =
    useState<Revision[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function fetchRevisions() {
    if (!token) {
      setRevisions([]);
      setLoading(false);
      return;
    }

    try {
      const data =
        await revisionService.getRevisions();

      setRevisions(data);
    } catch (error) {
      console.error(
        "Fetch Revision Error:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  async function createRevision(
    revision: RevisionPayload
  ) {
    try {
      await revisionService.createRevision(
        revision
      );

      await fetchRevisions();
    } catch (error) {
      console.error(
        "Create Revision Error:",
        error
      );
    }
  }

  async function updateRevision(
    id: string,
    revision: Partial<RevisionPayload>
  ) {
    try {
      await revisionService.updateRevision(
        id,
        revision
      );

      await fetchRevisions();
    } catch (error) {
      console.error(
        "Update Revision Error:",
        error
      );
    }
  }

  async function deleteRevision(
    id: string
  ) {
    try {
      await revisionService.deleteRevision(
        id
      );

      await fetchRevisions();
    } catch (error) {
      console.error(
        "Delete Revision Error:",
        error
      );
    }
  }

  useEffect(() => {
    fetchRevisions();
  }, [token]);

  return {
    revisions,
    loading,

    fetchRevisions,

    createRevision,

    updateRevision,

    deleteRevision,
  };
}