"use client";

import { useState } from "react";

import PlannerHeader from "./PlannerHeader";
import PlannerSidebar from "./PlannerSidebar";
import PlannerStats from "./PlannerStats";
import PlannerTaskList from "./PlannerTaskList";
import PlannerProgress from "./PlannerProgress";
import PlannerSummary from "./PlannerSummary";
import PlannerAnalytics from "./PlannerAnalytics";
import TaskEditor from "./TaskEditor";
import TaskFilters from "./TaskFilters";
import TaskSearch from "./TaskSearch";
import TaskCalendar from "./TaskCalendar";
import PlannerBoard from "./board/PlannerBoard";

import PageContainer from "@/components/common/PageContainer";
import EditTaskModal from "@/components/tasks/EditTaskModal";

import { PlannerTask } from "@/types/planner";
import { usePlannerShared } from "@/hooks/usePlannerShared";

export default function PlannerDashboard() {
  const {
    filteredTasks,
    stats,
    filter,
    setFilter,
    addTask,
    editTask,
    deleteTask,
    toggleTask,
  } = usePlannerShared();

  const [selectedTask, setSelectedTask] =
    useState<PlannerTask | null>(null);

  const [view, setView] =
    useState<"list" | "board">("list");

  return (
    <PageContainer>
      <div className="flex flex-col lg:flex-row gap-6 w-full">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <PlannerSidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0 space-y-6">
          <PlannerHeader />

          <PlannerStats
            total={stats.total}
            completed={stats.completed}
            pending={stats.pending}
            highPriority={stats.highPriority}
            estimatedMinutes={stats.estimatedMinutes}
          />

          <PlannerProgress
            completed={stats.completed}
            total={stats.total}
          />

          <PlannerSummary
            completed={stats.completed}
            pending={stats.pending}
          />

          <PlannerAnalytics
            completion={stats.completion}
          />

          <TaskSearch
            value={filter.search}
            onChange={(search) =>
              setFilter({
                ...filter,
                search,
              })
            }
          />

          <TaskFilters
            filter={filter}
            onChange={setFilter}
          />

          {/* View Switch */}
          <div className="flex justify-center sm:justify-end">
            <div className="flex rounded-2xl bg-gray-100 p-1">
              <button
                onClick={() => setView("list")}
                className={`px-4 sm:px-5 py-2 rounded-xl font-medium transition ${
                  view === "list"
                    ? "bg-white shadow text-blue-600"
                    : "text-gray-500"
                }`}
              >
                📄 List
              </button>

              <button
                onClick={() => setView("board")}
                className={`px-4 sm:px-5 py-2 rounded-xl font-medium transition ${
                  view === "board"
                    ? "bg-white shadow text-blue-600"
                    : "text-gray-500"
                }`}
              >
                📦 Board
              </button>
            </div>
          </div>

          <TaskEditor onSave={addTask} />

          <TaskCalendar />

          {view === "list" ? (
            <PlannerTaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={setSelectedTask}
            />
          ) : (
            <PlannerBoard
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={setSelectedTask}
            />
          )}

          {selectedTask && (
            <EditTaskModal
              task={selectedTask}
              onSave={async (_, data) => {
                await editTask({
                  ...selectedTask,
                  task: data.title ?? selectedTask.task,
                  subject:
                    (data.subject as PlannerTask["subject"]) ??
                    selectedTask.subject,
                  chapter:
                    data.chapter ?? selectedTask.chapter,
                  priority:
                    (data.priority as PlannerTask["priority"]) ??
                    selectedTask.priority,
                  date:
                    data.dueDate ?? selectedTask.date,
                });

                setSelectedTask(null);
              }}
              onClose={() => setSelectedTask(null)}
            />
          )}
        </div>
      </div>
    </PageContainer>
  );
}
