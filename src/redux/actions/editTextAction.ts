import type { EditTextType } from "../reducers/editTextReducer";

export type EditTextActionsType =
  | ReturnType<typeof initEditText>
  | ReturnType<typeof changeEditText>;

export const initEditText = (text: EditTextType) => {
  return {
    type: "initEditText",
    payload: text,
  } as const;
};

export const changeEditText = (text: EditTextType) => {
  return {
    type: "changeEditText",
    payload: text,
  } as const;
};
