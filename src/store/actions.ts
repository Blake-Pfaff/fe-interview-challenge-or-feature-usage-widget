import { fetchUsageData, fetchAccountData } from "../api/mockApi";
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
import type { AppDispatch } from "./index";

// Usage Action Creators
export const fetchUsageRequest = (): FetchUsageRequestAction => ({
  type: ActionTypes.FETCH_USAGE_REQUEST,
});

export const fetchUsageSuccess = (
  data: UsageData
): FetchUsageSuccessAction => ({
  type: ActionTypes.FETCH_USAGE_SUCCESS,
  payload: data,
});

export const fetchUsageFailure = (error: string): FetchUsageFailureAction => ({
  type: ActionTypes.FETCH_USAGE_FAILURE,
  payload: error,
});

// Account Action Creators
export const fetchAccountRequest = (): FetchAccountRequestAction => ({
  type: ActionTypes.FETCH_ACCOUNT_REQUEST,
});

export const fetchAccountSuccess = (
  data: AccountData
): FetchAccountSuccessAction => ({
  type: ActionTypes.FETCH_ACCOUNT_SUCCESS,
  payload: data,
});

export const fetchAccountFailure = (
  error: string
): FetchAccountFailureAction => ({
  type: ActionTypes.FETCH_ACCOUNT_FAILURE,
  payload: error,
});

// Async Thunks
export const fetchUsage = () => {
  return async (dispatch: AppDispatch) => {
    dispatch(fetchUsageRequest());
    try {
      const data = await fetchUsageData();
      dispatch(fetchUsageSuccess(data));
    } catch (error) {
      dispatch(
        fetchUsageFailure(
          error instanceof Error ? error.message : "Failed to fetch usage data"
        )
      );
    }
  };
};

export const fetchAccount = () => {
  return async (dispatch: AppDispatch) => {
    dispatch(fetchAccountRequest());
    try {
      const data = await fetchAccountData();
      dispatch(fetchAccountSuccess(data));
    } catch (error) {
      dispatch(
        fetchAccountFailure(
          error instanceof Error
            ? error.message
            : "Failed to fetch account data"
        )
      );
    }
  };
};

export const fetchAllData = () => {
  return async (dispatch: AppDispatch) => {
    await Promise.all([dispatch(fetchUsage()), dispatch(fetchAccount())]);
  };
};
