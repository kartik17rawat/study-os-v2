"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";
import AIStudyCoach from "@/components/ai/AIStudyCoach";

export default function AIPage() {
  return (
    <ProtectedRoute>
      <MainLayout>
        <div className="space-y-8">
          <div className="rounded-3xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">
            <h1 className="text-4xl font-bold">🤖 AI Study Coach</h1>

            <p className="mt-2 text-blue-100">
              Get personalized study insights, recommendations, and progress
              analysis powered by your Study OS data.
            </p>
          </div>

          <AIStudyCoach />
        </div>
      </MainLayout>
    </ProtectedRoute>
  );
}
