interface QueryScreenState {
  isLoading: boolean;
  isError: boolean;
  isFetching?: boolean;
  refetch?: () => void;
}

interface QueryScreenResult {
  showLoading: boolean;
  showError: boolean;
  refreshing: boolean;
  onRefresh?: () => void;
  onRetry?: () => void;
}

/** Normalize React Query state for screen-level QueryBoundary + pull-to-refresh */
export function useQueryScreen({
  isLoading,
  isError,
  isFetching = false,
  refetch,
}: QueryScreenState): QueryScreenResult {
  return {
    showLoading: isLoading,
    showError: isError,
    refreshing: isFetching && !isLoading,
    onRefresh: refetch,
    onRetry: refetch,
  };
}
