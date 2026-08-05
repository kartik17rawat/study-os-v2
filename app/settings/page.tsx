"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";

import AppearanceSettings from "@/components/settings/AppearanceSettings";
import StudySettings from "@/components/settings/StudySettings";
import NotificationSettings from "@/components/settings/NotificationSettings";
import AccountSettings from "@/components/settings/AccountSettings";

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <MainLayout>
        <div className="space-y-8">
          <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">
            <h1 className="text-4xl font-bold">⚙️ Settings</h1>

            <p className="mt-2 text-blue-100">
              Customize your Study OS experience.
            </p>
          </div>

          <AppearanceSettings />

          <StudySettings />

          <NotificationSettings />

          <AccountSettings />
        </div>
      </MainLayout>
    </ProtectedRoute>
  );
}
