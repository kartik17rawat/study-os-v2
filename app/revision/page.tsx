"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";

import RevisionDashboard from "@/components/revision/RevisionDashboard";

export default function RevisionPage() {
  return (
    <ProtectedRoute>
      <MainLayout>
        <RevisionDashboard />
      </MainLayout>
    </ProtectedRoute>
  );
}
