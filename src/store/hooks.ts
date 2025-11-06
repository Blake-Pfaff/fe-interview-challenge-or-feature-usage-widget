import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "./index";

// Typed dispatch hook that properly handles thunks
export const useAppDispatch = () => useDispatch<AppDispatch>();

// Typed selector hook for convenience
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
