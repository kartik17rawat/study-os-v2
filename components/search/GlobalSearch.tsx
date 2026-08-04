"use client";

import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import { useSearch } from "@/hooks/useSearch";

export default function GlobalSearch() {
  const {
    query,
    setQuery,
    results,
    loading,
  } = useSearch();

  return (
    <div className="relative w-full max-w-2xl">

      <SearchBar
        query={query}
        onChange={setQuery}
      />

      {query.trim() !== "" && (
        <div className="absolute left-0 right-0 top-full z-50">
          <SearchResults
            results={results}
            loading={loading}
          />
        </div>
      )}

    </div>
  );
}