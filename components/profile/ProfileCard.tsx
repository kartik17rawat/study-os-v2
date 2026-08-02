"use client";

import Card from "@/components/common/Card";

export default function ProfileCard() {
  return (
    <Card title="Student">

      <div className="text-center">

        <div className="w-28 h-28 rounded-full bg-blue-600 mx-auto flex items-center justify-center text-white text-4xl font-bold">

          K

        </div>

        <h2 className="text-2xl font-bold mt-4">
          Kartik Rawat
        </h2>

        <p className="text-gray-500">
          JEE 2028 Aspirant
        </p>

        <p className="mt-4">
          Allen Career Institute
        </p>

      </div>

    </Card>
  );
}