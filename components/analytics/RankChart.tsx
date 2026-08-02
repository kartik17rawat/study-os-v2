"use client";

interface Props {
  rank: number;
}

export default function RankChart({
  rank,
}: Props) {

  return (

    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold">

        Best Rank

      </h2>

      <div className="mt-10 text-center">

        <h1 className="text-6xl font-bold text-blue-600">

          #{rank}

        </h1>

      </div>

    </div>

  );

}