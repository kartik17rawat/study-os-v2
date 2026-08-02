"use client";

interface Props {

  completed: number;

  target: number;

}

export default function DailyGoal({

  completed,

  target,

}: Props) {

  const percent =

    target === 0

      ? 0

      : Math.round(

          (completed / target) * 100

        );

  return (

    <div className="bg-white rounded-2xl border shadow-md p-6">

      <h2 className="text-xl font-bold">

        Daily Goal

      </h2>

      <p className="mt-4 text-gray-600">

        {completed} / {target} Tasks

      </p>

      <div className="w-full bg-gray-200 h-3 rounded-full mt-4">

        <div

          className="bg-green-600 h-3 rounded-full"

          style={{

            width: `${Math.min(

              percent,

              100

            )}%`,

          }}

        />

      </div>

      <p className="mt-4 font-semibold">

        {percent}% Completed

      </p>

    </div>

  );

}