import type { InputErrorActionsType } from "../actions/inputErrorActions";

type ErrorType = boolean;

const initialError = {
  error: false as ErrorType,
};

type InitialErrorType = typeof initialError;

const inputErrorReducer = (
  store: InitialErrorType = initialError,
  action: InputErrorActionsType,
): InitialErrorType => {
  switch (action.type) {
    case "error":
      return {
        ...store,
        error: true,
      };
    case "notError":
      return {
        ...store,
        error: false,
      };
    default:
      return store;
  }
};
export default inputErrorReducer;
