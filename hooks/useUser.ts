import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

import { userService } from '@/services/userService';
import { useAuthStore } from '@/store/useAuthStore';

export const USER_KEYS = {
  profile: ['user', 'profile'] as const,
};

export function useUser() {
  const setUser = useAuthStore((s) => s.setUser);

  const query = useQuery({
    queryKey: USER_KEYS.profile,
    queryFn: async () => {
      const response = await userService.getProfile();
      return response.data;
    },
  });

  useEffect(() => {
    if (query.data) {
      setUser(query.data);
    }
  }, [query.data, setUser]);

  return query;
}
