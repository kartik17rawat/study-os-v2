"use client";

import { Notification } from "@/types/notification";

interface Props {
  notification: Notification;
}

export default function NotificationCard({
  notification,
}: Props) {
  return (
    <div className="bg-white rounded-xl border shadow p-4">

      <div className="flex justify-between">

        <div>

          <h3 className="font-bold">
            {notification.title}
          </h3>

          <p className="text-gray-500 mt-1">
            {notification.message}
          </p>

        </div>

        <span
          className={`text-sm px-3 py-1 rounded-full ${
            notification.priority === "High"
              ? "bg-red-100 text-red-700"
              : notification.priority === "Medium"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {notification.priority}
        </span>

      </div>

      <div className="mt-4 text-sm text-gray-400">
        {new Date(notification.date).toLocaleDateString()}
      </div>

    </div>
  );
}