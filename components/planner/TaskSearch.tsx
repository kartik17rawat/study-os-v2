"use client";

import { Search, X } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function TaskSearch({ value, onChange }: Props) {
  return (
    <div className="relative">
      {/* Search Icon */}

      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      {/* Input */}

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search tasks, chapters, topics..."
        className="
          w-full
          rounded-2xl
          border
          border-gray-200
          bg-white
          py-4
          pl-12
          pr-24
          text-gray-700
          shadow-sm
          transition-all
          duration-300
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-100
          focus:outline-none
        "
      />

      {/* Clear Button */}

      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-16 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition"
        >
          <X size={18} />
        </button>
      )}

      {/* Keyboard Shortcut */}

      <div className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg bg-gray-100 px-2 py-1 text-xs text-gray-500 border">
        Ctrl K
      </div>
    </div>
  );
}
