"use client";

import { Revision } from "@/types/revision";

interface Props {
  revision: Revision | null;
}

export default function RevisionDetails({
  revision,
}: Props) {

  if (!revision) return null;

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold">
        {revision.topic}
      </h2>

      <div className="mt-5 space-y-3">

        <p>Subject : {revision.subject}</p>

        <p>Chapter : {revision.chapter}</p>

        <p>Difficulty : {revision.difficulty}</p>

        <p>Next Revision : {revision.nextRevision}</p>

        <p>Notes : {revision.notes}</p>

      </div>

    </div>

  );

}