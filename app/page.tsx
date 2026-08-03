"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";

import MainLayout from "@/components/layout/MainLayout";
import DashboardGrid from "@/components/dashboard/DashboardGrid";

import StatsCards from "@/components/dashboard/StatsCards";
import ProgressBar from "@/components/dashboard/ProgressBar";
import SubjectProgress from "@/components/dashboard/SubjectProgress";
import TaskList from "@/components/tasks/TaskList";
import AddTask from "@/components/tasks/AddTask";

import StudyCalendar from "@/components/calendar/StudyCalendar";
import AnalyticsDashboard from "@/components/analytics/AnalyticsDashboard";

import TodayFocus from "@/components/dashboard/TodayFocus";
import StreakCard from "@/components/dashboard/StreakCard";
import PomodoroTimer from "@/components/dashboard/PomodoroTimer";
import QuickActions from "@/components/dashboard/QuickActions";
import DailyGoal from "@/components/dashboard/DailyGoal";
import WeeklyProgress from "@/components/dashboard/WeeklyProgress";
import TodaysRevisions from "@/components/dashboard/TodaysRevisions";
import UpcomingTests from "@/components/dashboard/UpcomingTests";

import DailyReportCard from "@/components/reports/DailyReportCard";
import EndDayButton from "@/components/reports/EndDayButton";

export default function Home() {
  return (
    <ProtectedRoute>
      <MainLayout>
        <TodayFocus
          totalTasks={10}
          completedTasks={5}
          studyMinutes={120}
        />

        <DashboardGrid
          left={
            <>
              <StatsCards
                total={10}
                completed={5}
                pending={5}
              />

              <ProgressBar
                completed={5}
                total={10}
              />

              <SubjectProgress
                physics={70}
                chemistry={50}
                maths={90}
              />

              <TaskList
                tasks={[]}
                onToggle={() => {}}
                onDelete={() => {}}
              />

              <StudyCalendar />

              <AnalyticsDashboard />

              <DailyReportCard />
            </>
          }
          right={
            <>
              <StreakCard />

              <PomodoroTimer />

              <QuickActions />

              <DailyGoal
                completed={5}
                target={10}
              />

              <WeeklyProgress
                hours={[6, 7, 5, 8, 4, 9, 6]}
              />

              <TodaysRevisions />

              <UpcomingTests />

              <AddTask
                onAdd={() => {}}
              />

              <EndDayButton />
            </>
          }
        />
      </MainLayout>
    </ProtectedRoute>
  );
}