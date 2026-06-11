import { useQuery } from '@tanstack/react-query';

import { insuranceService } from '@/services/insuranceService';
import { useUser } from '@/hooks/useUser';

export const INSURANCE_KEYS = {
  linked: (userId: string) => ['insurance', 'linked', userId] as const,
};

export function useInsurance() {
  const { data: user } = useUser();

  return useQuery({
    queryKey: INSURANCE_KEYS.linked(user?.id ?? ''),
    queryFn: async () => {
      if (!user?.id) return null;
      const res = await insuranceService.getLinkedInsurance(user.id);
      return res.data;
    },
    enabled: !!user?.id,
  });
}
