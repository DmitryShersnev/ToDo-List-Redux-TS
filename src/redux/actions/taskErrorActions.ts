import type { ErrorTaskId } from "../reducers/taskErrorReducer";

export type TaskErrorActionsType =
  | ReturnType<typeof setError>
  | ReturnType<typeof clearError>;

export const setError = (id: ErrorTaskId) => {
  return {
    type: "setError",
    payload: id,
  } as const;
};

export const clearError = () => {
  return {
    type: "clearError",
  } as const;
};
