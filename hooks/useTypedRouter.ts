import { useRouter } from 'expo-router';

import { toRoute } from '@/utils/navigation';

export function useTypedRouter() {
  const router = useRouter();

  return {
    back: () => router.back(),
    push: (path: string) => router.push(toRoute(path)),
    replace: (path: string) => router.replace(toRoute(path)),
    canGoBack: router.canGoBack,
  };
}
