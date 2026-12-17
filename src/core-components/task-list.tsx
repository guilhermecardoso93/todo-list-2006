import useTasks from "../hooks/use-task";
import Button from "../components/button";

import PlusIcon from "../assets/icons/plus.svg?react";
import TaskItem from "./task-item";

export default function TaskList() {
  const {} = useTasks();
  return (
    <>
      <section>
        <Button icon={PlusIcon} className="w-full text-gray-400">
          Nova tarefa
        </Button>
      </section>
      <section className="space-y-2">
        <TaskItem />
        <TaskItem />
        <TaskItem />
        <TaskItem />
      </section>
    </>
  );
}
