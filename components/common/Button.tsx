"use client";

import { ButtonHTMLAttributes } from "react";

interface Props
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;

  variant?:
    | "primary"
    | "secondary"
    | "danger"
    | "success";
}

export default function Button({
  loading,
  children,
  variant = "primary",
  className = "",
  ...props
}: Props) {

  const colors = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    secondary:
      "bg-gray-200 hover:bg-gray-300 text-gray-900",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",

    success:
      "bg-green-600 hover:bg-green-700 text-white",
  };

  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className={`
        px-5
        py-2.5
        rounded-xl
        font-medium
        transition
        disabled:opacity-50
        ${colors[variant]}
        ${className}
      `}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}