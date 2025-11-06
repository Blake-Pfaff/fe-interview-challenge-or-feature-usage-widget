import { usageReducer, accountReducer } from "./reducers";
import {
  ActionTypes,
  UsageData,
  AccountData,
  FetchUsageRequestAction,
  FetchUsageSuccessAction,
  FetchUsageFailureAction,
  FetchAccountRequestAction,
  FetchAccountSuccessAction,
  FetchAccountFailureAction,
} from "../types";

describe("usageReducer", () => {
  const initialState = {
    data: null,
    loading: false,
    error: null,
  };

  const mockUsageData: UsageData = {
    contacts: {
      current: 850,
      limit: 1000,
      percentUsed: 85,
    },
    emailSends: {
      remaining: 1200,
      limit: 10000,
      resetDate: "2025-10-20T00:00:00Z",
      percentUsed: 88,
    },
  };

  it("returns initial state when action type is unknown", () => {
    const result = usageReducer(undefined, { type: "UNKNOWN_ACTION" } as any);
    expect(result).toEqual(initialState);
  });

  it("handles FETCH_USAGE_REQUEST", () => {
    const action: FetchUsageRequestAction = {
      type: ActionTypes.FETCH_USAGE_REQUEST,
    };
    const result = usageReducer(initialState, action);
    expect(result).toEqual({
      data: null,
      loading: true,
      error: null,
    });
  });

  it("handles FETCH_USAGE_SUCCESS", () => {
    const action: FetchUsageSuccessAction = {
      type: ActionTypes.FETCH_USAGE_SUCCESS,
      payload: mockUsageData,
    };
    const result = usageReducer(
      { data: null, loading: true, error: null },
      action
    );
    expect(result).toEqual({
      data: mockUsageData,
      loading: false,
      error: null,
    });
  });

  it("handles FETCH_USAGE_FAILURE", () => {
    const action: FetchUsageFailureAction = {
      type: ActionTypes.FETCH_USAGE_FAILURE,
      payload: "Network error",
    };
    const result = usageReducer(
      { data: null, loading: true, error: null },
      action
    );
    expect(result).toEqual({
      data: null,
      loading: false,
      error: "Network error",
    });
  });

  it("clears error on new request", () => {
    const stateWithError = {
      data: null,
      loading: false,
      error: "Previous error",
    };
    const action: FetchUsageRequestAction = {
      type: ActionTypes.FETCH_USAGE_REQUEST,
    };
    const result = usageReducer(stateWithError, action);
    expect(result.error).toBeNull();
  });
});

describe("accountReducer", () => {
  const initialState = {
    data: null,
    loading: false,
    error: null,
  };

  const mockAccountData: AccountData = {
    planName: "Plus",
    planTier: "plus",
    upgradeable: true,
    nextTier: {
      name: "Professional",
      contactLimit: 2500,
      emailSendLimit: 25000,
    },
  };

  it("returns initial state when action type is unknown", () => {
    const result = accountReducer(undefined, { type: "UNKNOWN_ACTION" } as any);
    expect(result).toEqual(initialState);
  });

  it("handles FETCH_ACCOUNT_REQUEST", () => {
    const action: FetchAccountRequestAction = {
      type: ActionTypes.FETCH_ACCOUNT_REQUEST,
    };
    const result = accountReducer(initialState, action);
    expect(result).toEqual({
      data: null,
      loading: true,
      error: null,
    });
  });

  it("handles FETCH_ACCOUNT_SUCCESS", () => {
    const action: FetchAccountSuccessAction = {
      type: ActionTypes.FETCH_ACCOUNT_SUCCESS,
      payload: mockAccountData,
    };
    const result = accountReducer(
      { data: null, loading: true, error: null },
      action
    );
    expect(result).toEqual({
      data: mockAccountData,
      loading: false,
      error: null,
    });
  });

  it("handles FETCH_ACCOUNT_FAILURE", () => {
    const action: FetchAccountFailureAction = {
      type: ActionTypes.FETCH_ACCOUNT_FAILURE,
      payload: "API error",
    };
    const result = accountReducer(
      { data: null, loading: true, error: null },
      action
    );
    expect(result).toEqual({
      data: null,
      loading: false,
      error: "API error",
    });
  });
});
