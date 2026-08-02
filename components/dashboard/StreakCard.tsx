"use client";

import Card from "@/components/common/Card";

export default function StreakCard() {

  const streak = 12;

  return (

    <Card title="Study Streak">

      <div className="text-center">

        <div className="text-6xl">

          🔥

        </div>

        <h2 className="text-5xl font-bold mt-4">

          {streak}

        </h2>

        <p className="text-gray-500 mt-3">

          Consecutive Study Days

        </p>

      </div>

    </Card>

  );

}