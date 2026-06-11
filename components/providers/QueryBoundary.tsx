import { View } from 'react-native';

import { EmptyState, LoadingState } from '@/components/ui';

interface QueryBoundaryProps {
  isLoading: boolean;
  isError: boolean;
  isEmpty?: boolean;
  onRetry?: () => void;
  loadingMessage?: string;
  errorTitle?: string;
  errorDescription?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  children: React.ReactNode;
}

export function QueryBoundary({
  isLoading,
  isError,
  isEmpty = false,
  onRetry,
  loadingMessage = 'Loading...',
  errorTitle = 'Something went wrong',
  errorDescription = 'We could not load this data. Please try again.',
  emptyTitle = 'No data found',
  emptyDescription,
  emptyActionLabel,
  onEmptyAction,
  children,
}: QueryBoundaryProps) {
  if (isLoading) {
    return <LoadingState message={loadingMessage} fullScreen />;
  }

  if (isError) {
    return (
      <View className="flex-1">
        <EmptyState
          variant="default"
          title={errorTitle}
          description={errorDescription}
          actionLabel="Try Again"
          onAction={onRetry}
        />
      </View>
    );
  }

  if (isEmpty) {
    return (
      <View className="flex-1">
        <EmptyState
          variant="default"
          title={emptyTitle}
          description={emptyDescription}
          actionLabel={emptyActionLabel}
          onAction={onEmptyAction}
        />
      </View>
    );
  }

  return <>{children}</>;
}
