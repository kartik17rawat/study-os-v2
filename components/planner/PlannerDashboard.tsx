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
import TaskDetails from "./TaskDetails";

import { PlannerTask } from "@/types/planner";
import { usePlanner } from "@/hooks/usePlanner";

export default function PlannerDashboard() {

  const {

    filteredTasks,

    stats,

    filter,

    setFilter,

    addTask,

    deleteTask,

    toggleTask,

  } = usePlanner();

  const [

    selectedTask,

    setSelectedTask,

  ] =
    useState<PlannerTask | null>(null);

  return (

    <div className="flex gap-6">

      <div className="w-72">

        <PlannerSidebar />

      </div>

      <div className="flex-1 space-y-6">

        <PlannerHeader />

        <PlannerStats stats={stats} />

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

          onChange={(search)=>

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

        <TaskEditor

          onSave={addTask}

        />

        <TaskCalendar />

        <PlannerTaskList

          tasks={filteredTasks}

          onToggle={toggleTask}

          onDelete={deleteTask}

          onEdit={setSelectedTask}

        />

      </div>

      <TaskDetails

        task={selectedTask}

        onClose={()=>

          setSelectedTask(null)

        }

      />

    </div>

  );

}