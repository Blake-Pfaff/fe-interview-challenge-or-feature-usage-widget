// Usage Data Types
export interface ContactsUsage {
  current: number;
  limit: number;
  percentUsed: number;
}

export interface EmailSendsUsage {
  remaining: number;
  limit: number;
  resetDate: string;
  percentUsed: number;
}

export interface UsageData {
  contacts: ContactsUsage;
  emailSends: EmailSendsUsage;
}

// Account/Plan Types
export interface NextTier {
  name: string;
  contactLimit: number;
  emailSendLimit: number;
}

export interface AccountData {
  planName: string;
  planTier: string;
  upgradeable: boolean;
  nextTier: NextTier | null;
}

// Redux State Types
export interface UsageState {
  data: UsageData | null;
  loading: boolean;
  error: string | null;
}

export interface AccountState {
  data: AccountData | null;
  loading: boolean;
  error: string | null;
}

export interface RootState {
  usage: UsageState;
  account: AccountState;
}

// Redux Action Types
export enum ActionTypes {
  FETCH_USAGE_REQUEST = "FETCH_USAGE_REQUEST",
  FETCH_USAGE_SUCCESS = "FETCH_USAGE_SUCCESS",
  FETCH_USAGE_FAILURE = "FETCH_USAGE_FAILURE",
  FETCH_ACCOUNT_REQUEST = "FETCH_ACCOUNT_REQUEST",
  FETCH_ACCOUNT_SUCCESS = "FETCH_ACCOUNT_SUCCESS",
  FETCH_ACCOUNT_FAILURE = "FETCH_ACCOUNT_FAILURE",
}

// Redux Action Interfaces
export interface FetchUsageRequestAction {
  type: ActionTypes.FETCH_USAGE_REQUEST;
}

export interface FetchUsageSuccessAction {
  type: ActionTypes.FETCH_USAGE_SUCCESS;
  payload: UsageData;
}

export interface FetchUsageFailureAction {
  type: ActionTypes.FETCH_USAGE_FAILURE;
  payload: string;
}

export interface FetchAccountRequestAction {
  type: ActionTypes.FETCH_ACCOUNT_REQUEST;
}

export interface FetchAccountSuccessAction {
  type: ActionTypes.FETCH_ACCOUNT_SUCCESS;
  payload: AccountData;
}

export interface FetchAccountFailureAction {
  type: ActionTypes.FETCH_ACCOUNT_FAILURE;
  payload: string;
}

export type UsageAction =
  | FetchUsageRequestAction
  | FetchUsageSuccessAction
  | FetchUsageFailureAction;

export type AccountAction =
  | FetchAccountRequestAction
  | FetchAccountSuccessAction
  | FetchAccountFailureAction;

export type AppAction = UsageAction | AccountAction;

// UI Component Types
export type UsageLevel = "normal" | "warning" | "critical";

export interface UsageColors {
  normal: string;
  warning: string;
  critical: string;
}
