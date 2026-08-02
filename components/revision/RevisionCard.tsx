"use client";

import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import { Revision } from "@/types/revision";

interface Props {

  revision: Revision;

  onToggle: (id: string) => void;

  onDelete: (id: string) => void;

}

export default function RevisionCard({

  revision,

  onToggle,

  onDelete,

}: Props) {

  return (

    <Card>

      <div className="flex justify-between">

        <div>

          <h2 className="text-xl font-bold">

            {revision.topic}

          </h2>

          <p className="text-gray-500">

            {revision.subject}

          </p>

          <p className="text-gray-500">

            {revision.chapter}

          </p>

        </div>

        <span>

          {revision.difficulty}

        </span>

      </div>

      <div className="mt-4 space-y-2">

        <p>

          Revision #

          {revision.revisionNumber}

        </p>

        <p>

          Next:

          {" "}

          {revision.nextRevision || "-"}

        </p>

      </div>

      <div className="flex gap-3 mt-6">

        <Button
          variant="success"
          onClick={() =>
            onToggle(revision.id)
          }
        >
          {revision.completed
            ? "Undo"
            : "Done"}
        </Button>

        <Button
          variant="danger"
          onClick={() =>
            onDelete(revision.id)
          }
        >
          Delete
        </Button>

      </div>

    </Card>

  );

}