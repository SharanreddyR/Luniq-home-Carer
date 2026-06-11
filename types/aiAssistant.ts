export type HealthPromptCategory = 'symptom' | 'medicine' | 'health-tip' | 'report';

export type PromptCategory =
  | 'greeting'
  | 'how-are-you'
  | 'thanks'
  | 'goodbye'
  | 'help'
  | 'general'
  | 'emergency'
  | 'appointment'
  | 'precaution'
  | HealthPromptCategory;

export type MessageRole = 'user' | 'assistant' | 'system';

export interface SuggestedPrompt {
  id: string;
  category: PromptCategory;
  label: string;
  prompt: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  category?: PromptCategory;
  isTyping?: boolean;
}

export interface AIAssistantConfig {
  assistantName: string;
  greeting: string;
  disclaimer: string;
  suggestedPrompts: SuggestedPrompt[];
  mockResponses: Record<HealthPromptCategory, string[]>;
}

export interface ConversationTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface SendMessagePayload {
  message: string;
  category?: PromptCategory;
  hasAttachment?: boolean;
  history?: ConversationTurn[];
}
