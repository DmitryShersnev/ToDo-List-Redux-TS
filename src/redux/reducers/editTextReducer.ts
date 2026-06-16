import type { EditTextActionsType } from "../actions/editTextAction";

export type EditTextType = string;

const initialEditText = { editText: "" as EditTextType };
type InitialEditTextType = typeof initialEditText;

const editTextReducer = (
  store: InitialEditTextType = initialEditText,
  action: EditTextActionsType,
): InitialEditTextType => {
  switch (action.type) {
    case "initEditText":
      return { ...store, editText: action.payload };
    case "changeEditText":
      return { ...store, editText: action.payload };

    default:
      return store;
  }
};

export default editTextReducer;
