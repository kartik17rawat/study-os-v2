"use client";

import { InputHTMLAttributes } from "react";

interface Props
  extends InputHTMLAttributes<HTMLInputElement> {

  label?: string;

  error?: string;

}

export default function Input({

  label,

  error,

  className = "",

  ...props

}: Props) {

  return (

    <div className="space-y-2">

      {label && (

        <label className="text-sm font-medium">

          {label}

        </label>

      )}

      <input

        {...props}

        className={`
          w-full
          rounded-xl
          border
          border-gray-300
          px-4
          py-3
          outline-none
          focus:ring-2
          focus:ring-blue-500
          ${className}
        `}
      />

      {error && (

        <p className="text-red-600 text-sm">

          {error}

        </p>

      )}

    </div>

  );

}