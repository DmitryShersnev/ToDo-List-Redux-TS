import type { TaskErrorActionsType } from "../actions/taskErrorActions";

export type ErrorTaskId = null | (number | string);

const initialTaskError = {
  errorTaskId: null as ErrorTaskId,
};

type InitialTaskErrorType = typeof initialTaskError;

const taskErrorReducer = (
  store: InitialTaskErrorType = initialTaskError,
  action: TaskErrorActionsType,
): InitialTaskErrorType => {
  switch (action.type) {
    case "setError":
      return {
        ...store,
        errorTaskId: action.payload,
      };
    case "clearError":
      return {
        ...store,
        errorTaskId: null,
      };
    default:
      return store;
  }
};
export default taskErrorReducer;
