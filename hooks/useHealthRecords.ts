import { useQuery } from '@tanstack/react-query';

import { healthRecordsService } from '@/services/healthRecordsService';

export const HEALTH_RECORDS_KEYS = {
  vault: ['health-records'] as const,
  document: (id: string) => ['health-records', 'document', id] as const,
};

export function useHealthRecordsVault() {
  return useQuery({
    queryKey: HEALTH_RECORDS_KEYS.vault,
    queryFn: async () => {
      const res = await healthRecordsService.getVault();
      return res.data;
    },
  });
}

export function useHealthRecordDocument(id: string) {
  return useQuery({
    queryKey: HEALTH_RECORDS_KEYS.document(id),
    queryFn: async () => {
      const res = await healthRecordsService.getDocument(id);
      return res.data;
    },
    enabled: !!id,
  });
}
