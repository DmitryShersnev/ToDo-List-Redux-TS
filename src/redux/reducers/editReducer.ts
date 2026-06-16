import type { EditActionsType } from "../actions/editActions";

export type EditTaskIdType = null | (number | string);

const initialValue = {
  editTaskId: null as EditTaskIdType,
};
type InitialValueType = typeof initialValue;

const editReducer = (
  store: InitialValueType = initialValue,
  action: EditActionsType,
): InitialValueType => {
  switch (action.type) {
    case "startEdit":
      return {
        ...store,
        editTaskId: action.payload.id,
      };
    case "stopEdit":
      return {
        ...store,
        editTaskId: null,
      };
    default:
      return store;
  }
};
export default editReducer;
