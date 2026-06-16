import "./App.css";

import Header from "./Header";
import InputTask from "./InputTask";
import TasksList from "./TasksList";
import Filtrarion from "./Filtration";
import Cleaning from "./Cleaning";

import { useAppSelector } from "./hooks/hooks";

type ItemType = {
  id: number | string;
  title: string;
  isDone: boolean;
};

function App() {
  const { tasks } = useAppSelector((store) => store.tasks);
  const { filter } = useAppSelector((store) => store.filter);

  const filteredTasks = tasks.filter((item: ItemType) => {
    if (filter === "all") return true;
    if (filter === "active") return !item.isDone;
    if (filter === "done") return item.isDone;
  });

  const countOfActive = tasks.filter(
    (item: ItemType) => item.isDone === false,
  ).length;

  return (
    <>
      <Header />

      <InputTask />
      <hr />
      <TasksList filteredTasks={filteredTasks} />
      <hr />
      <Filtrarion />
      <hr />
      <Cleaning countOfActive={countOfActive} />
    </>
  );
}

export default App;
