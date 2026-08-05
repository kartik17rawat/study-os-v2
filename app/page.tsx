"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";

import DashboardGrid from "@/components/dashboard/DashboardGrid";
import TodayFocus from "@/components/dashboard/TodayFocus";
import StatsCards from "@/components/dashboard/StatsCards";
import ProductivityScore from "@/components/dashboard/ProductivityScore";
import PomodoroTimer from "@/components/dashboard/PomodoroTimer";

import TodayTasks from "@/components/dashboard/widgets/TodayTasks";
import UpcomingTests from "@/components/dashboard/widgets/UpcomingTests";
import UpcomingRevisions from "@/components/dashboard/widgets/UpcomingRevisions";
import StudyStreak from "@/components/dashboard/widgets/StudyStreak";
import GoalProgress from "@/components/dashboard/widgets/GoalProgress";
import DailySummary from "@/components/dashboard/widgets/DailySummary";

import Calendar from "@/components/calendar/Calendar";
import AnalyticsDashboard from "@/components/analytics/AnalyticsDashboard";

import WeeklyStudyChart from "@/components/charts/WeeklyStudyChart";
import SubjectPieChart from "@/components/charts/SubjectPieChart";
import ProductivityChart from "@/components/charts/ProductivityChart";

import TaskList from "@/components/tasks/TaskList";
import AddTask from "@/components/tasks/AddTask";

import SmartRevisionQueue from "@/components/revision/SmartRevisionQueue";
import NotificationList from "@/components/notifications/NotificationList";
import ReportCard from "@/components/reports/ReportCard";
import AIStudyCoach from "@/components/ai/AIStudyCoach";

import { useTasks } from "@/hooks/useTasks";
import { useDashboard } from "@/hooks/useDashboard";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useChartData } from "@/hooks/useChartData";

export default function Home() {
  const { tasks, loading, addTask, updateTask, deleteTask } = useTasks();

  const { dashboard } = useDashboard();

  const analytics = useAnalytics();

  const chartData = useChartData();

  return (
    <ProtectedRoute>
      <MainLayout>
        <TodayFocus
          totalTasks={dashboard.totalTasks}
          completedTasks={dashboard.completedTasks}
          studyMinutes={dashboard.todayStudyMinutes}
        />

        <AIStudyCoach />

        <DashboardGrid
          left={
            <>
              <StatsCards
                total={analytics.totalTasks}
                completed={analytics.completedTasks}
                pending={analytics.pendingTasks}
              />

              <TodayTasks tasks={dashboard.todayTasks} />

              <Calendar />

              <AnalyticsDashboard />

              <TaskList
                tasks={tasks}
                loading={loading}
                updateTask={updateTask}
                deleteTask={deleteTask}
              />
            </>
          }
          right={
            <>
              <DailySummary
                todayStudyMinutes={dashboard.todayStudyMinutes}
                totalTasks={dashboard.totalTasks}
                completedTasks={dashboard.completedTasks}
                totalTests={dashboard.totalTests}
                totalRevisions={dashboard.totalRevisions}
              />

              <ProductivityScore />

              <GoalProgress
                completed={dashboard.completedTasks}
                target={dashboard.totalTasks || 1}
              />

              <StudyStreak streak={dashboard.studyStreak} />

              <UpcomingTests tests={dashboard.upcomingTests} />

              <UpcomingRevisions revisions={dashboard.upcomingRevisions} />

              <PomodoroTimer />

              <NotificationList />

              <SmartRevisionQueue />

              <ReportCard />

              <AddTask onAdd={addTask} />

              <WeeklyStudyChart data={chartData.weeklyHours} />

              <SubjectPieChart
                physics={analytics.physics}
                chemistry={analytics.chemistry}
                maths={analytics.maths}
              />

              <ProductivityChart data={chartData.productivity} />
            </>
          }
        />
      </MainLayout>
    </ProtectedRoute>
  );
}
