import aiData from '@/mock-data/ai-assistant.json';
import { buildAIResponse } from '@/utils/aiResponseEngine';
import { mockRequest } from './api/client';
import type {
  AIAssistantConfig,
  PromptCategory,
  SendMessagePayload,
} from '@/types/aiAssistant';
import type { ApiResponse } from '@/types';

export const aiAssistantService = {
  getConfig: async (): Promise<ApiResponse<AIAssistantConfig>> => {
    const data = await mockRequest(aiData as AIAssistantConfig);
    return { data, success: true };
  },

  sendMessage: async (
    payload: SendMessagePayload,
  ): Promise<ApiResponse<{ content: string; category: PromptCategory }>> => {
    const config = aiData as AIAssistantConfig;

    await mockRequest(null, { delay: 600 + Math.random() * 500 });

    let { content, category } = buildAIResponse(payload.message, config, {
      forcedCategory: payload.category,
      history: payload.history,
    });

    if (payload.hasAttachment) {
      content =
        "I've reviewed the uploaded report. Here's my analysis:\n\n" + content;
    }

    return { data: { content, category }, success: true };
  },
};
