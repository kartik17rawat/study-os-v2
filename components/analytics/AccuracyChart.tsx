"use client";

interface Props {
  accuracy: number;
}

export default function AccuracyChart({
  accuracy,
}: Props) {

  return (

    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold">

        Accuracy

      </h2>

      <div className="mt-8">

        <div className="h-5 rounded-full bg-gray-200">

          <div
            className="h-5 rounded-full bg-green-600"
            style={{
              width: `${accuracy}%`,
            }}
          />

        </div>

        <h2 className="text-4xl font-bold mt-5">

          {accuracy}%

        </h2>

      </div>

    </div>

  );

}