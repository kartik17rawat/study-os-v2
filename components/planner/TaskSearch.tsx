"use client";

import SearchInput from "@/components/common/SearchInput";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function TaskSearch({
  value,
  onChange,
}: Props) {

  return (

    <SearchInput

      value={value}

      onChange={onChange}

      placeholder="Search Planner..."

    />

  );

}