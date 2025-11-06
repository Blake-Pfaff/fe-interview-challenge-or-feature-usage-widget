import {
  legacy_createStore as createStore,
  applyMiddleware,
  Dispatch,
  AnyAction,
  MiddlewareAPI,
} from "redux";
import { rootReducer } from "./reducers";
import type { RootState as RootStateType } from "../types";

// Simple thunk middleware with proper types
const thunkMiddleware =
  (store: MiddlewareAPI<Dispatch, RootStateType>) =>
  (next: Dispatch<AnyAction>) =>
  <ReturnType = unknown>(
    action: AnyAction | Function
  ): ReturnType | AnyAction => {
    if (typeof action === "function") {
      return action(store.dispatch, store.getState);
    }
    return next(action);
  };

// Create the Redux store with thunk middleware
export const store = createStore(rootReducer, applyMiddleware(thunkMiddleware));

// Export types for TypeScript
export type RootState = RootStateType;

// Type for thunk functions
type ThunkAction<ReturnType = void> = (
  dispatch: AppDispatch,
  getState: () => RootState
) => ReturnType;

// Enhanced dispatch type that handles both regular actions and thunks
export type AppDispatch = typeof store.dispatch &
  (<T>(action: ThunkAction<T>) => T);
