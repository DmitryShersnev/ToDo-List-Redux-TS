import type { TypedUseSelectorHook } from "react-redux";
import type { StoreState } from "../redux/store";
import { useSelector } from "react-redux";

export const useAppSelector: TypedUseSelectorHook<StoreState> = useSelector;
