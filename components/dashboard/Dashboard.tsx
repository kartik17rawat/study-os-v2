"use client";

import DashboardHeader from "./DashboardHeader";
import DashboardGrid from "./DashboardGrid";
import StatsCards from "./StatsCards";
import TodayFocus from "./TodayFocus";
import ProgressBar from "./ProgressBar";
import SubjectProgress from "./SubjectProgress";
import WeeklyProgress from "./WeeklyProgress";
import StreakCard from "./StreakCard";
import PomodoroTimer from "./PomodoroTimer";
import QuickActions from "./QuickActions";
import UpcomingTests from "./UpcomingTests";
import TodaysRevisions from "./TodaysRevisions";
import DailyGoal from "./DailyGoal";

interface DashboardProps {
  totalTasks: number;
  completedTasks: number;
  studyMinutes: number;
  physics: number;
  chemistry: number;
  maths: number;
}

export default function Dashboard({
  totalTasks,
  completedTasks,
  studyMinutes,
  physics,
  chemistry,
  maths,
}: DashboardProps) {
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="space-y-6">
      {/* Dashboard Hero */}
      <DashboardHeader />

      {/* Today's Focus */}
      <TodayFocus
        totalTasks={totalTasks}
        completedTasks={completedTasks}
        studyMinutes={studyMinutes}
      />

      {/* Statistics */}
      <StatsCards
        total={totalTasks}
        completed={completedTasks}
        pending={pendingTasks}
      />

      {/* Overall Progress */}
      <ProgressBar completed={completedTasks} total={totalTasks} />

      {/* Dashboard Layout */}
      <DashboardGrid
        left={
          <>
            <SubjectProgress
              subjectProgress={{
                Physics: physics,
                Chemistry: chemistry,
                Maths: maths,
              }}
            />

            <WeeklyProgress hours={[6, 7, 5, 8, 9, 4, 7]} />
          </>
        }
        right={
          <>
            <DailyGoal completed={completedTasks} target={10} />

            <StreakCard />

            <PomodoroTimer />

            <QuickActions />

            <TodaysRevisions />

            <UpcomingTests />
          </>
        }
      />
    </div>
  );
}
