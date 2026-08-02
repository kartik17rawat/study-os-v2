"use client";

import Modal from "@/components/common/Modal";
import { Chapter } from "@/types/chapters";

interface Props {
  chapter: Chapter | null;
  onClose: () => void;
}

export default function ChapterDetails({
  chapter,
  onClose,
}: Props) {

  if (!chapter) return null;

  return (

    <Modal
      open={true}
      title={chapter.name}
      onClose={onClose}
    >

      <div className="space-y-4">

        <p>
          <b>Subject:</b> {chapter.subject}
        </p>

        <p>
          <b>Status:</b> {chapter.status}
        </p>

        <p>
          <b>Topics:</b>{" "}
          {chapter.completedTopics}/
          {chapter.totalTopics}
        </p>

        <p>
          <b>Mastery:</b>{" "}
          {chapter.mastery}%
        </p>

        <p>
          <b>Notes:</b>{" "}
          {chapter.notes}
        </p>

      </div>

    </Modal>

  );

}