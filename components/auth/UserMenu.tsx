"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function UserMenu() {
  const router = useRouter();

  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <div className="flex items-center gap-4">
      <div className="text-right">
        <h3 className="font-semibold text-gray-800">
          {user?.name}
        </h3>

        <p className="text-sm text-gray-500">
          {user?.email}
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600 transition"
      >
        Logout
      </button>
    </div>
  );
}