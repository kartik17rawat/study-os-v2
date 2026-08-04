"use client";

import { Test } from "@/types/test";

interface UpcomingTestsProps {
  tests: Test[];
}

export default function UpcomingTests({
  tests,
}: UpcomingTestsProps) {
  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold">
          🧪 Upcoming Tests
        </h2>

        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-semibold">
          {tests.length}
        </span>

      </div>

      {tests.length === 0 ? (
        <div className="text-center py-10">

          <p className="text-gray-500">
            No upcoming tests.
          </p>

        </div>
      ) : (
        <div className="space-y-4">

          {tests.map((test) => (

            <div
              key={test._id}
              className="flex justify-between items-center border rounded-lg p-4 hover:bg-gray-50 transition"
            >

              <div>

                <h3 className="font-semibold text-lg">
                  {test.title}
                </h3>

                <p className="text-gray-500">
                  {test.subject} • {test.type}
                </p>

              </div>

              <div className="text-right">

                <p className="font-semibold text-blue-600">
                  {new Date(
                    test.testDate
                  ).toLocaleDateString()}
                </p>

                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
                    test.status === "Analyzed"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {test.status}
                </span>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}