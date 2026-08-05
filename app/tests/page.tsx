"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";
import TestDashboard from "@/components/tests/TestDashboard";

export default function TestsPage() {
  return (
    <ProtectedRoute>
      <MainLayout>
        <TestDashboard />
      </MainLayout>
    </ProtectedRoute>
  );
}
