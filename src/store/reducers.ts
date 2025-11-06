import {
  ActionTypes,
  UsageState,
  AccountState,
  RootState,
  UsageAction,
  AccountAction,
} from "../types";

// Initial States
const initialUsageState: UsageState = {
  data: null,
  loading: false,
  error: null,
};

const initialAccountState: AccountState = {
  data: null,
  loading: false,
  error: null,
};

// Usage Reducer
export const usageReducer = (
  state: UsageState = initialUsageState,
  action: UsageAction
): UsageState => {
  switch (action.type) {
    case ActionTypes.FETCH_USAGE_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case ActionTypes.FETCH_USAGE_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        error: null,
      };
    case ActionTypes.FETCH_USAGE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

// Account Reducer
export const accountReducer = (
  state: AccountState = initialAccountState,
  action: AccountAction
): AccountState => {
  switch (action.type) {
    case ActionTypes.FETCH_ACCOUNT_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case ActionTypes.FETCH_ACCOUNT_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        error: null,
      };
    case ActionTypes.FETCH_ACCOUNT_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

// Root Reducer
export const rootReducer = (
  state: RootState | undefined,
  action: UsageAction | AccountAction
): RootState => {
  return {
    usage: usageReducer(state?.usage, action as UsageAction),
    account: accountReducer(state?.account, action as AccountAction),
  };
};
