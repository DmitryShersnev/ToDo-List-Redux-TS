export type TasksActionsType =
  | ReturnType<typeof add>
  | ReturnType<typeof changeCheckbox>
  | ReturnType<typeof deleteTask>
  | ReturnType<typeof clearDoneTasks>
  | ReturnType<typeof addNewTask>;

export const add = (title: string) => {
  return {
    type: "add",
    payload: title,
  } as const;
};

export const changeCheckbox = (id: number | string) => {
  return {
    type: "changeCheckbox",
    payload: id,
  } as const;
};

export const deleteTask = (id: number | string) => {
  return {
    type: "deleteTask",
    payload: id,
  } as const;
};

export const clearDoneTasks = () => {
  return {
    type: "clearDoneTasks",
  } as const;
};

export const addNewTask = (newTask: { id: string; title: string }) => {
  return {
    type: "addNewTask",
    payload: newTask,
  } as const;
};
