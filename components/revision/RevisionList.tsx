"use client";

import EmptyState from "@/components/common/EmptyState";
import RevisionCard from "./RevisionCard";
import { Revision } from "@/types/revision";

interface Props {

  revisions: Revision[];

  onToggle: (id: string) => void;

  onDelete: (id: string) => void;

}

export default function RevisionList({

  revisions,

  onToggle,

  onDelete,

}: Props) {

  if (revisions.length === 0) {

    return (

      <EmptyState

        title="No Revisions"

        description="Create your first revision."

      />

    );

  }

  return (

    <div className="space-y-5">

      {revisions.map(revision => (

        <RevisionCard

          key={revision.id}

          revision={revision}

          onToggle={onToggle}

          onDelete={onDelete}

        />

      ))}

    </div>

  );

}