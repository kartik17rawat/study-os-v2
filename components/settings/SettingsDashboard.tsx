"use client";

import SettingsHeader from "./SettingsHeader";
import AppearanceSettings from "./AppearanceSettings";
import NotificationSettings from "./NotificationSettings";
import StorageSettings from "./StorageSettings";
import AboutSettings from "./AboutSettings";

export default function SettingsDashboard() {
  return (
    <div className="space-y-6">
      <SettingsHeader />

      <AppearanceSettings />

      <NotificationSettings />

      <StorageSettings />

      <AboutSettings />
    </div>
  );
}
