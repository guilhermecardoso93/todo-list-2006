
import React from "react";
import { TASKS_KEY, type Task } from "../models/task";

export default function useTasks() {
  const [tasks, setTasks] = React.useState<Task[]>(() => {
    const storedTasks = localStorage.getItem(TASKS_KEY);

    return storedTasks ? JSON.parse(storedTasks) : [];
  });

  React.useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  return {
    tasks,
    setTasks,
    tasksCount: tasks.length,
    concludedTaskCount: tasks.filter((task) => task.concluded).length,
  };
}
