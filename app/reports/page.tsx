"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";

import ReportStats from "@/components/reports/ReportStats";
import ReportCard from "@/components/reports/ReportCard";
import ReportPreview from "@/components/reports/ReportPreview";
import ReportHistory from "@/components/reports/ReportHistory";
import ReportCharts from "@/components/reports/ReportCharts";

export default function ReportsPage() {
  return (
    <ProtectedRoute>
      <MainLayout>
        <div className="space-y-8">
          <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-600 p-8 text-white shadow-xl">
            <h1 className="text-4xl font-bold">📄 Reports Dashboard</h1>

            <p className="mt-2 text-blue-100">
              Analyze your complete study performance, export reports, and
              review your progress.
            </p>
          </div>

          <ReportStats />

          <ReportCard />

          <ReportCharts />

          <ReportPreview />

          <ReportHistory />
        </div>
      </MainLayout>
    </ProtectedRoute>
  );
}
