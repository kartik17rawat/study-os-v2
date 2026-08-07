"use client";

import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function PageContainer({ children }: Props) {
  return (
    <div className="mx-auto w-full max-w-screen-2xl px-3 sm:px-5 lg:px-8">
      {children}
    </div>
  );
}
