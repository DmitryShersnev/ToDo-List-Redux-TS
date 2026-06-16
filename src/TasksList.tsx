import Task from "./Task";

type ItemType = {
  id: number | string;
  title: string;
  isDone: boolean;
};

type PropsType = {
  filteredTasks: ItemType[];
};

const TasksList: React.FC<PropsType> = ({ filteredTasks }) => {
  return (
    <>
      {filteredTasks.map((item: ItemType) => (
        <Task key={item.id} item={item} />
      ))}
    </>
  );
};

export default TasksList;
