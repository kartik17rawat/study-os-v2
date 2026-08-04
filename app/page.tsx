"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";
import DashboardGrid from "@/components/dashboard/DashboardGrid";
import WeeklyStudyChart from "@/components/charts/WeeklyStudyChart";
import TodayFocus from "@/components/dashboard/TodayFocus";
import StatsCards from "@/components/dashboard/StatsCards";
import SubjectProgressChart from "@/components/charts/SubjectProgressChart";
import TaskList from "@/components/tasks/TaskList";
import AddTask from "@/components/tasks/AddTask";
import ProductivityChart from "@/components/charts/ProductivityChart";
import Calendar from "@/components/calendar/Calendar";

import ProductivityScore from "@/components/dashboard/ProductivityScore";
import PomodoroTimer from "@/components/dashboard/PomodoroTimer";

import TodayTasks from "@/components/dashboard/widgets/TodayTasks";
import UpcomingTests from "@/components/dashboard/widgets/UpcomingTests";
import UpcomingRevisions from "@/components/dashboard/widgets/UpcomingRevisions";
import StudyStreak from "@/components/dashboard/widgets/StudyStreak";
import GoalProgress from "@/components/dashboard/widgets/GoalProgress";
import DailySummary from "@/components/dashboard/widgets/DailySummary";

import { useTasks } from "@/hooks/useTasks";
import { useDashboard } from "@/hooks/useDashboard";
import AnalyticsDashboard from "@/components/analytics/AnalyticsDashboard";
import smartRevisionQueue from "@/components/revision/SmartRevisionQueue";
import NotificationList from "@/components/notifications/NotificationList";

import ReportCard from "@/components/reports/ReportCard";

import SmartRevisionQueue from "@/components/revision/SmartRevisionQueue";

export default function Home() {
  const {
    tasks,
    loading,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const {
    dashboard,
    tests,
    revisions,
  } = useDashboard();

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <ProtectedRoute>
      <MainLayout>

        <TodayFocus
          totalTasks={dashboard.totalTasks}
          completedTasks={dashboard.completedTasks}
          studyMinutes={dashboard.todayStudyMinutes}
        />

        <DashboardGrid

          left={
            <>

              <StatsCards
                total={dashboard.totalTasks}
                completed={dashboard.completedTasks}
                pending={pending}
              />

              <TodayTasks
                tasks={dashboard.todayTasks}
              />

              <Calendar />

              <AnalyticsDashboard />

<SmartRevisionQueue />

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
              <GoalProgress
                completed={dashboard.completedTasks}
                target={dashboard.totalTasks || 1}
              />

              <StudyStreak
                streak={dashboard.studyStreak}
              />

              <UpcomingTests
                tests={dashboard.upcomingTests}
              />

              <UpcomingRevisions
                revisions={dashboard.upcomingRevisions}
              />

              <PomodoroTimer />

<NotificationList />
<SmartRevisionQueue />
<ReportCard />

              <AddTask
                onAdd={createTask}
              />
<WeeklyStudyChart
  data={[
    { day: "Mon", hours: 5 },
    { day: "Tue", hours: 7 },
    { day: "Wed", hours: 4 },
    { day: "Thu", hours: 8 },
    { day: "Fri", hours: 6 },
    { day: "Sat", hours: 9 },
    { day: "Sun", hours: 5 },
  ]}
/>
<SubjectProgressChart
  physics={70}
  chemistry={50}
  maths={85}
/>  
<ProductivityChart
  data={[
    { day: "Mon", productivity: 65 },
    { day: "Tue", productivity: 82 },
    { day: "Wed", productivity: 70 },
    { day: "Thu", productivity: 90 },
    { day: "Fri", productivity: 74 },
    { day: "Sat", productivity: 96 },
    { day: "Sun", productivity: 80 },
  ]}
/>



            </>
          }

        />

      </MainLayout>
    </ProtectedRoute>
  );
}