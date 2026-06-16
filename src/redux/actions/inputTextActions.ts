import type { InputTextType } from "../reducers/inputTextReducer";

export type InputTextActionsType =
  | ReturnType<typeof change>
  | ReturnType<typeof add>;

export const change = (inputText: InputTextType) => {
  return {
    type: "change",
    payload: inputText,
  } as const;
};

export const add = () => {
  return {
    type: "add",
  } as const;
};
