"use client";

interface Props {

  value: string;

  placeholder?: string;

  onChange: (
    value: string
  ) => void;

}

export default function SearchInput({

  value,

  placeholder = "Search...",

  onChange,

}: Props) {

  return (

    <input

      value={value}

      placeholder={placeholder}

      onChange={(e)=>
        onChange(
          e.target.value
        )
      }

      className="
        w-full
        border
        rounded-xl
        px-4
        py-3
        outline-none
        focus:ring-2
        focus:ring-blue-500
      "

    />

  );

}