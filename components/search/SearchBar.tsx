"use client";

interface SearchBarProps {
  query: string;
  onChange: (value: string) => void;
}

export default function SearchBar({
  query,
  onChange,
}: SearchBarProps) {
  return (
    <div className="relative w-full">

      <input
        type="text"
        value={query}
        onChange={(e) =>
          onChange(e.target.value)
        }
        placeholder="Search tasks, tests, revisions..."
        className="w-full rounded-xl border border-gray-300 bg-white px-12 py-3 text-gray-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        🔍
      </div>

      {query && (
        <button
          onClick={() => onChange("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition"
        >
          ✕
        </button>
      )}

    </div>
  );
}