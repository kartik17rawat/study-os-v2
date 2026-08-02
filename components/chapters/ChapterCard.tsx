"use client";

import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import { Chapter } from "@/types/chapters";

interface Props {

  chapter: Chapter;

  onDelete: (id: string) => void;

}

export default function ChapterCard({

  chapter,

  onDelete,

}: Props) {

  return (

    <Card>

      <div className="flex justify-between">

        <div>

          <h2 className="text-xl font-bold">

            {chapter.name}

          </h2>

          <p className="text-gray-500">

            {chapter.subject}

          </p>

          <p className="text-gray-500">

            {chapter.completedTopics}

            /

            {chapter.totalTopics}

            {" "}Topics

          </p>

        </div>

        <div className="text-right">

          <h2 className="text-3xl font-bold text-blue-600">

            {chapter.mastery}%

          </h2>

          <p className="text-sm text-gray-500">

            {chapter.status}

          </p>

        </div>

      </div>

      <div className="mt-6">

        <Button
          variant="danger"
          onClick={() =>
            onDelete(chapter.id)
          }
        >
          Delete
        </Button>

      </div>

    </Card>

  );

}