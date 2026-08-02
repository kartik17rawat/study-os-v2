"use client";

import Card from "@/components/common/Card";

interface Props {

  totalTasks: number;

  completedTasks: number;

  studyMinutes: number;

}

export default function TodayFocus({

  totalTasks,

  completedTasks,

  studyMinutes,

}: Props) {

  return (

    <Card
      title="Today's Focus"
      subtitle="Your progress today"
    >

      <div className="grid md:grid-cols-3 gap-6">

        <div className="text-center">

          <h3 className="text-gray-500">
            Tasks
          </h3>

          <p className="text-4xl font-bold text-blue-600 mt-2">

            {completedTasks}

            <span className="text-lg text-gray-500">

              /{totalTasks}

            </span>

          </p>

        </div>

        <div className="text-center">

          <h3 className="text-gray-500">
            Study Time
          </h3>

          <p className="text-4xl font-bold text-green-600 mt-2">

            {studyMinutes}

          </p>

          <p className="text-sm text-gray-500">

            minutes

          </p>

        </div>

        <div className="text-center">

          <h3 className="text-gray-500">

            Progress

          </h3>

          <p className="text-4xl font-bold text-purple-600 mt-2">

            {totalTasks === 0
              ? 0
              : Math.round(
                  (completedTasks /
                    totalTasks) *
                    100
                )}

            %

          </p>

        </div>

      </div>

    </Card>

  );

}