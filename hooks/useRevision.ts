"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Revision,
  RevisionFilter,
} from "@/types/revision";

import {
  calculateRevisionStats,
} from "@/utils/revision";

import {
  loadRevision,
  saveRevision,
} from "@/utils/revisionStorage";

export function useRevision() {

  const [
    revisions,
    setRevisions,
  ] =
    useState<Revision[]>([]);

  const [
    filter,
    setFilter,
  ] =
    useState<RevisionFilter>({
      search: "",
      subject: "",
      difficulty: "",
      status: "",
    });

  useEffect(() => {
    setRevisions(
      loadRevision()
    );
  }, []);

  useEffect(() => {
    saveRevision(
      revisions
    );
  }, [revisions]);

  function addRevision(
    revision: Revision
  ) {

    setRevisions(prev => [
      ...prev,
      revision,
    ]);

  }

  function deleteRevision(
    id: string
  ) {

    setRevisions(prev =>
      prev.filter(
        r => r.id !== id
      )
    );

  }

  function toggleRevision(
    id: string
  ) {

    setRevisions(prev =>
      prev.map(r =>
        r.id === id
          ? {
              ...r,
              completed:
                !r.completed,
              status:
                r.completed
                  ? "Pending"
                  : "Completed",
            }
          : r
      )
    );

  }

  const filtered =
    useMemo(() => {

      return revisions.filter(
        revision => {

          if (
            filter.search &&
            !revision.topic
              .toLowerCase()
              .includes(
                filter.search.toLowerCase()
              )
          )
            return false;

          if (
            filter.subject &&
            revision.subject !==
              filter.subject
          )
            return false;

          if (
            filter.difficulty &&
            revision.difficulty !==
              filter.difficulty
          )
            return false;

          if (
            filter.status &&
            revision.status !==
              filter.status
          )
            return false;

          return true;

        }
      );

    }, [
      revisions,
      filter,
    ]);

  const stats =
    calculateRevisionStats(
      revisions
    );

  return {

    revisions,

    filtered,

    stats,

    filter,

    setFilter,

    addRevision,

    deleteRevision,

    toggleRevision,

  };

}