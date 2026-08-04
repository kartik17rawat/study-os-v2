"use client";

import { Bell } from "lucide-react";
import { useNotifications } from "@/hooks/useNotifications";

export default function NotificationBell() {
  const { unreadCount } =
    useNotifications();

  return (
    <button className="relative">

      <Bell size={26} />

      {unreadCount > 0 && (

        <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">

          {unreadCount}

        </span>

      )}

    </button>
  );
}