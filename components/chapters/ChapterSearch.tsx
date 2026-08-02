"use client";

interface Props {

  value: string;

  onChange: (value: string) => void;

}

export default function ChapterSearch({

  value,

  onChange,

}: Props) {

  return (

    <input

      className="w-full border rounded-xl p-3"

      placeholder="Search Chapters..."

      value={value}

      onChange={(e)=>
        onChange(e.target.value)
      }

    />

  );

}