"use client";

import { useAI } from "@/hooks/useAI";
import type { AIPlanItem } from "@/lib/ai/planner";
import type { AIRecommendation } from "@/lib/ai/recommendations";

export default function AIStudyCoach() {
  const {
    loading,
    dailyPlan,
    recommendations,
    insights,
    prediction,
  } = useAI();

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow border p-6">
        <h2 className="text-2xl font-bold">
          🤖 AI Study Coach
        </h2>

        <p className="mt-4 text-gray-500">
          Loading AI...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-2xl p-8 shadow">

        <h1 className="text-3xl font-bold">
          🤖 AI Study Coach
        </h1>

        <p className="mt-3 opacity-90">
          Personalized recommendations based on your study data.
        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-xl shadow border p-6">

          <h2 className="text-xl font-bold mb-5">
            📈 Performance Prediction
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span>Predicted Productivity</span>
              <span className="font-bold">
                {prediction.predictedProductivity}%
              </span>
            </div>

            <div className="flex justify-between">
              <span>Weekly Trend</span>
              <span className="font-bold">
                {prediction.weeklyTrend}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Burnout Risk</span>
              <span className="font-bold">
                {prediction.burnoutRisk}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Goal Completion</span>
              <span className="font-bold">
                {prediction.estimatedGoalCompletion}%
              </span>
            </div>

          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">

            <p className="text-blue-700">
              {prediction.message}
            </p>

          </div>

        </div>

        <div className="bg-white rounded-xl shadow border p-6">

          <h2 className="text-xl font-bold mb-5">
            💡 AI Insights
          </h2>

          <div className="space-y-3">

            <p>
              <strong>Strongest Subject:</strong>{" "}
              {insights.strongestSubject}
            </p>

            <p>
              <strong>Weakest Subject:</strong>{" "}
              {insights.weakestSubject}
            </p>

            <p>
              <strong>Consistency:</strong>{" "}
              {insights.consistency}%
            </p>

            <p>
              <strong>Productivity:</strong>{" "}
              {insights.productivity}%
            </p>

          </div>

        </div>

      </div>

      <div className="bg-white rounded-xl shadow border p-6">

        <h2 className="text-xl font-bold mb-5">
          📅 Today's AI Study Plan
        </h2>

        {dailyPlan.length === 0 ? (

          <p className="text-gray-500">
            No study plan available.
          </p>

        ) : (

          <div className="space-y-4">

            {dailyPlan.map(
              (
                item: AIPlanItem,
                index: number
              ) => (

                <div
                  key={index}
                  className="border rounded-xl p-4"
                >

                  <div className="flex justify-between">

                    <div>

                      <h3 className="font-bold">
                        {item.title}
                      </h3>

                      <p className="text-gray-500">
                        {item.subject} • {item.chapter}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="font-semibold">
                        {item.priority}
                      </p>

                      <p className="text-sm text-gray-500">
                        {item.estimatedMinutes} min
                      </p>

                    </div>

                  </div>

                  <p className="mt-3 text-sm text-gray-600">
                    {item.reason}
                  </p>

                </div>

              )
            )}

          </div>

        )}

      </div>

      <div className="bg-white rounded-xl shadow border p-6">

        <h2 className="text-xl font-bold mb-5">
          🎯 AI Recommendations
        </h2>

        <div className="space-y-4">

          {recommendations.map(
            (
              item: AIRecommendation,
              index: number
            ) => (

              <div
                key={index}
                className="border rounded-xl p-4"
              >

                <div className="flex justify-between">

                  <div>

                    <h3 className="font-semibold">
                      {item.chapter}
                    </h3>

                    <p className="text-gray-500">
                      {item.subject}
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="font-bold">
                      {item.priority}
                    </p>

                    <p className="text-sm">
                      {item.action}
                    </p>

                  </div>

                </div>

                <p className="mt-3 text-sm text-gray-600">
                  {item.reason}
                </p>

              </div>

            )
          )}

        </div>

      </div>

    </div>
  );
}