export * from './user';
export * from './care';
export * from './appointment';
export * from './analytics';
export * from './navigation';
export * from './dashboard';
export * from './serviceBooking';
export * from './emergency';
export * from './familyMonitoring';
export * from './healthRecords';
export * from './aiAssistant';
export * from './wearables';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

/** Async data state — renamed to avoid clash with LoadingState UI component */
export type AsyncState = 'idle' | 'loading' | 'success' | 'error';

/** @deprecated Use AsyncState instead */
export type LoadingState = AsyncState;
