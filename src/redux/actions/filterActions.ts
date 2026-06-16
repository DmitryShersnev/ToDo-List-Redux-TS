export type FilterActionsType =
  | ReturnType<typeof all>
  | ReturnType<typeof done>
  | ReturnType<typeof active>;

export const all = () => {
  return {
    type: "all",
  } as const;
};

export const done = () => {
  return {
    type: "done",
  } as const;
};

export const active = () => {
  return {
    type: "active",
  } as const;
};
