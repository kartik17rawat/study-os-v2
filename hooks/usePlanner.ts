"use client";

import {

  useEffect,

  useMemo,

  useState,

} from "react";

import {

  PlannerTask,

  PlannerFilter,

} from "@/types/planner";

import {

  calculatePlannerStats,

} from "@/utils/planner";

import {

  loadPlanner,

  savePlanner,

} from "@/utils/plannerStorage";

export function usePlanner() {

  const [

    tasks,

    setTasks,

  ] = useState<
    PlannerTask[]
  >([]);

  const [

    filter,

    setFilter,

  ] =
    useState<PlannerFilter>({

      search: "",

      subject: "",

      priority: "",

      status: "",

    });

  useEffect(() => {

    setTasks(
      loadPlanner()
    );

  }, []);

  useEffect(() => {

    savePlanner(
      tasks
    );

  }, [tasks]);

  function addTask(

    task: PlannerTask

  ) {

    setTasks(prev => [

      ...prev,

      task,

    ]);

  }

  function deleteTask(

    id: string

  ) {

    setTasks(prev =>

      prev.filter(

        task =>
          task.id !== id

      )

    );

  }

  function toggleTask(

    id: string

  ) {

    setTasks(prev =>

      prev.map(task =>

        task.id === id

          ? {

              ...task,

              completed:
                !task.completed,

              status:
                task.completed

                  ? "Pending"

                  : "Completed",

            }

          : task

      )

    );

  }

  const filteredTasks =
    useMemo(() => {

      return tasks.filter(
        task => {

          if (

            filter.search &&

            !task.task
              .toLowerCase()
              .includes(
                filter.search.toLowerCase()
              )

          )
            return false;

          if (

            filter.subject &&

            task.subject !==
              filter.subject

          )
            return false;

          if (

            filter.priority &&

            task.priority !==
              filter.priority

          )
            return false;

          if (

            filter.status &&

            task.status !==
              filter.status

          )
            return false;

          return true;

        }

      );

    }, [

      tasks,

      filter,

    ]);

  const stats =
    calculatePlannerStats(
      tasks
    );

  return {

    tasks,

    filteredTasks,

    stats,

    filter,

    setFilter,

    addTask,

    deleteTask,

    toggleTask,

  };

}