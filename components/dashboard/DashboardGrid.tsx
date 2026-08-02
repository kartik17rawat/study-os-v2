"use client";

import { ReactNode } from "react";

interface Props {

  left: ReactNode;

  right: ReactNode;

}

export default function DashboardGrid({

  left,

  right,

}: Props) {

  return (

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

      <div className="xl:col-span-2 space-y-6">

        {left}

      </div>

      <div className="space-y-6">

        {right}

      </div>

    </div>

  );

}