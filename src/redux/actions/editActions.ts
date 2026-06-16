import type { EditTaskIdType } from "../reducers/editReducer";

export type EditActionsType =
  | ReturnType<typeof startEdit>
  | ReturnType<typeof stopEdit>;

export const startEdit = (id: EditTaskIdType) => {
  return {
    type: "startEdit",
    payload: { id: id },
  } as const;
};

export const stopEdit = () => {
  return {
    type: "stopEdit",
  } as const;
};
