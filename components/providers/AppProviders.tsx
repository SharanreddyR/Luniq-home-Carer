import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

import { AppThemeProvider } from '@/theme/ThemeProvider';
import { useAppStore } from '@/store/useAppStore';

interface AppProvidersProps {
  children: React.ReactNode;
}

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const themeMode = useAppStore((s) => s.themeMode);
  return <AppThemeProvider mode={themeMode}>{children}</AppThemeProvider>;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeWrapper>{children}</ThemeWrapper>
    </QueryClientProvider>
  );
}
