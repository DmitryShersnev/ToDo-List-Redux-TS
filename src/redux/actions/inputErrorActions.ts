export type InputErrorActionsType =
  | ReturnType<typeof inputError>
  | ReturnType<typeof inputNotError>;

export const inputError = () => {
  return {
    type: "error",
  } as const;
};

export const inputNotError = () => {
  return {
    type: "notError",
  } as const;
};
