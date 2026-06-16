import type { TasksActionsType } from "../actions/tasksActions";

export type Task = { id: string | number; title: string; isDone: boolean };

const initialTasks = {
  tasks: [] as Task[],
};

type InitialTasksType = typeof initialTasks;

const taskReducer = (
  store: InitialTasksType = initialTasks,
  action: TasksActionsType,
): InitialTasksType => {
  switch (action.type) {
    case "add":
      return {
        ...store,
        tasks: [
          ...store.tasks,
          {
            id: crypto.randomUUID(),
            title: action.payload,
            isDone: false,
          },
        ],
      };

    case "changeCheckbox": {
      return {
        ...store,
        tasks: store.tasks.map((item) =>
          item.id === action.payload ? { ...item, isDone: !item.isDone } : item,
        ),
      };
    }
    case "deleteTask": {
      return {
        ...store,
        tasks: store.tasks.filter((item) => item.id !== action.payload),
      };
    }
    case "clearDoneTasks":
      return {
        ...store,
        tasks: store.tasks.filter((item) => item.isDone === false),
      };
    case "addNewTask": {
      return {
        ...store,
        tasks: store.tasks.map((item) =>
          item.id === action.payload.id
            ? { ...item, title: action.payload.title }
            : item,
        ),
      };
    }
    default:
      return store;
  }
};
export default taskReducer;
