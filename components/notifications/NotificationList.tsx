"use client";

import NotificationCard from "./NotificationCard";
import { useNotifications } from "@/hooks/useNotifications";

export default function NotificationList() {
  const {
    notifications,
    unreadCount,
  } = useNotifications();

  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          🔔 Notifications
        </h2>

        <span className="bg-red-500 text-white rounded-full px-3 py-1 text-sm">
          {unreadCount}
        </span>

      </div>

      {notifications.length === 0 ? (

        <p className="text-gray-500">
          No notifications 🎉
        </p>

      ) : (

        <div className="space-y-4">

          {notifications.map((notification) => (

            <NotificationCard
              key={notification.id}
              notification={notification}
            />

          ))}

        </div>

      )}

    </div>
  );
}