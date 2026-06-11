import { useQuery, useMutation } from '@tanstack/react-query';

import { aiAssistantService } from '@/services/aiAssistantService';
import type { SendMessagePayload } from '@/types/aiAssistant';

export const AI_ASSISTANT_KEYS = {
  config: ['ai-assistant', 'config'] as const,
};

export function useAIAssistantConfig() {
  return useQuery({
    queryKey: AI_ASSISTANT_KEYS.config,
    queryFn: async () => {
      const res = await aiAssistantService.getConfig();
      return res.data;
    },
    staleTime: Infinity,
  });
}

export function useSendAIMessage() {
  return useMutation({
    mutationFn: async (payload: SendMessagePayload) => {
      const res = await aiAssistantService.sendMessage(payload);
      return res.data;
    },
  });
}
