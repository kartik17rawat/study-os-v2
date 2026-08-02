"use client";

interface Props {
  text?: string;
}

export default function Loading({
  text = "Loading...",
}: Props) {

  return (

    <div className="flex flex-col items-center justify-center py-12">

      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"/>

      <p className="mt-5 text-gray-500">

        {text}

      </p>

    </div>

  );

}