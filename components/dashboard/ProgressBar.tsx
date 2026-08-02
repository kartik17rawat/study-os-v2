"use client";

interface Props {

  completed: number;

  total: number;

}

export default function ProgressBar({

  completed,

  total,

}: Props) {

  const percent =

    total === 0

      ? 0

      : Math.round(

          (completed / total) * 100

        );

  return (

    <div className="bg-white rounded-2xl shadow-md border p-6">

      <div className="flex justify-between">

        <h2 className="font-bold text-lg">

          Daily Progress

        </h2>

        <span>

          {percent}%

        </span>

      </div>

      <div className="w-full bg-gray-200 h-4 rounded-full mt-5 overflow-hidden">

        <div

          className="bg-blue-600 h-4 rounded-full transition-all"

          style={{

            width: `${percent}%`,

          }}

        />

      </div>

      <p className="mt-4 text-gray-500">

        {completed} of {total} tasks completed

      </p>

    </div>

  );

}