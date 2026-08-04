"use client";

import { SearchResult } from "@/utils/search";

interface SearchResultsProps {
  results: SearchResult[];
  loading: boolean;
}

export default function SearchResults({
  results,
  loading,
}: SearchResultsProps) {
  if (loading) {
    return (
      <div className="bg-white border rounded-xl shadow mt-3 p-4">
        <p className="text-gray-500">
          Searching...
        </p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="bg-white border rounded-xl shadow mt-3 p-4">
        <p className="text-gray-500">
          No matching results found.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border rounded-xl shadow mt-3 divide-y">

      {results.map((result) => {

        const badgeColor =
          result.type === "Task"
            ? "bg-blue-100 text-blue-700"
            : result.type === "Test"
            ? "bg-purple-100 text-purple-700"
            : "bg-green-100 text-green-700";

        return (

          <div
            key={`${result.type}-${result.id}`}
            className="p-4 hover:bg-gray-50 transition cursor-pointer"
          >

            <div className="flex justify-between items-center">

              <div>

                <h3 className="font-semibold text-lg">
                  {result.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {result.subject}
                </p>

                <p className="text-gray-400 text-xs mt-1">
                  {result.chapter}
                </p>

              </div>

              <div className="text-right">

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${badgeColor}`}
                >
                  {result.type}
                </span>

                <p className="text-xs text-gray-500 mt-2">
                  {new Date(
                    result.date
                  ).toLocaleDateString()}
                </p>

              </div>

            </div>

          </div>

        );
      })}

    </div>
  );
}