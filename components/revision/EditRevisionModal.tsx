"use client";

import { useState } from "react";

import {
  Revision,
  RevisionPayload,
} from "@/types/revision";

interface EditRevisionModalProps {
  revision: Revision;

  onSave: (
    id: string,
    data: Partial<RevisionPayload>
  ) => Promise<void>;

  onClose: () => void;
}

export default function EditRevisionModal({
  revision,
  onSave,
  onClose,
}: EditRevisionModalProps) {
  const [title, setTitle] =
    useState(revision.title);

  const [subject, setSubject] =
    useState<
      "Physics" |
      "Chemistry" |
      "Maths"
    >(revision.subject);

  const [chapter, setChapter] =
    useState(revision.chapter);

  const [stage, setStage] =
    useState<
      | "Revision 1"
      | "Revision 2"
      | "Revision 3"
      | "Revision 4"
      | "Final Revision"
    >(revision.stage);

  const [
    revisionDate,
    setRevisionDate,
  ] = useState(
    revision.revisionDate.split("T")[0]
  );

  const [duration, setDuration] =
    useState(revision.duration);

  const [notes, setNotes] =
    useState(revision.notes);

  async function handleSave() {
    await onSave(revision._id, {
      title,
      subject,
      chapter,
      stage,
      revisionDate,
      duration,
      notes,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-xl p-6 w-[600px] max-h-[90vh] overflow-y-auto space-y-4">

        <h2 className="text-2xl font-bold">
          ✏️ Edit Revision
        </h2>

        <input
          className="border rounded-lg p-3 w-full"
          placeholder="Revision Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <select
          className="border rounded-lg p-3 w-full"
          value={subject}
          onChange={(e) =>
            setSubject(
              e.target.value as
                | "Physics"
                | "Chemistry"
                | "Maths"
            )
          }
        >
          <option>Physics</option>
          <option>Chemistry</option>
          <option>Maths</option>
        </select>

        <input
          className="border rounded-lg p-3 w-full"
          placeholder="Chapter"
          value={chapter}
          onChange={(e) =>
            setChapter(e.target.value)
          }
        />

        <select
          className="border rounded-lg p-3 w-full"
          value={stage}
          onChange={(e) =>
            setStage(
              e.target.value as
                | "Revision 1"
                | "Revision 2"
                | "Revision 3"
                | "Revision 4"
                | "Final Revision"
            )
          }
        >
          <option>Revision 1</option>
          <option>Revision 2</option>
          <option>Revision 3</option>
          <option>Revision 4</option>
          <option>Final Revision</option>
        </select>

        <input
          type="date"
          className="border rounded-lg p-3 w-full"
          value={revisionDate}
          onChange={(e) =>
            setRevisionDate(
              e.target.value
            )
          }
        />

        <input
          type="number"
          className="border rounded-lg p-3 w-full"
          placeholder="Duration (minutes)"
          value={duration}
          onChange={(e) =>
            setDuration(
              Number(
                e.target.value
              )
            )
          }
        />

        <textarea
          rows={4}
          className="border rounded-lg p-3 w-full"
          placeholder="Notes"
          value={notes}
          onChange={(e) =>
            setNotes(e.target.value)
          }
        />

        <div className="flex justify-end gap-3 pt-2">

          <button
            onClick={onClose}
            className="border px-4 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}