"use client";

import { ReactNode, useState } from "react";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main Content */}
     <div className="min-h-screen flex flex-col lg:ml-64 w-full">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

       <main className="flex-1 w-full overflow-x-hidden">
  {children}
</main>
      </div>
    </div>
  );
}
