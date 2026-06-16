import type { InputTextActionsType } from "../actions/inputTextActions";

export type InputTextType = string;

const initialInputText = { inputText: "" as InputTextType };

type InitialUnputTextType = typeof initialInputText;

const inputTextReducer = (
  store: InitialUnputTextType = initialInputText,
  action: InputTextActionsType,
): InitialUnputTextType => {
  switch (action.type) {
    case "change":
      return { ...store, inputText: action.payload };
    case "add":
      return { ...store, inputText: "" };

    default:
      return store;
  }
};

export default inputTextReducer;
