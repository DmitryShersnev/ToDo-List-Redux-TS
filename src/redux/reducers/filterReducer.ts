import type { FilterActionsType } from "../actions/filterActions";

type FilterType = string;

const initialFilter = {
  filter: "all" as FilterType,
};

type InitialFilterType = typeof initialFilter;

const filterReducer = (
  store: InitialFilterType = initialFilter,
  action: FilterActionsType,
): InitialFilterType => {
  switch (action.type) {
    case "all":
      return {
        ...store,
        filter: "all",
      };
    case "done":
      return {
        ...store,
        filter: "done",
      };
    case "active":
      return {
        ...store,
        filter: "active",
      };
    default:
      return store;
  }
};
export default filterReducer;
