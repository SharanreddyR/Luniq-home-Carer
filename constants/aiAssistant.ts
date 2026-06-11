import type { PromptCategory } from '@/types/aiAssistant';

/** ChatGPT + Apple Health inspired palette */
export const AI_COLORS = {
  background: '#F7F7F8',
  surface: '#FFFFFF',
  userBubble: '#2F80ED',
  assistantBubble: '#FFFFFF',
  assistantBorder: '#E5E7EB',
  inputBg: '#FFFFFF',
  inputBorder: '#D1D5DB',
  text: '#1F2937',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  accent: '#34C759',
  accentLight: '#E8F8EF',
  headerGradient: ['#1A1A2E', '#2F80ED'] as const,
  voiceActive: '#EB5757',
  voiceIdle: '#2F80ED',
  promptBg: '#F0F4FF',
  promptBorder: '#D6E7FD',
} as const;

export const PROMPT_CATEGORY_LABELS: Record<PromptCategory, string> = {
  greeting: 'Greeting',
  'how-are-you': 'Conversation',
  thanks: 'Thanks',
  goodbye: 'Goodbye',
  help: 'Help',
  general: 'General',
  emergency: 'Emergency',
  appointment: 'Appointments',
  precaution: 'Health Precautions',
  symptom: 'Symptom Questions',
  medicine: 'Medicine Questions',
  'health-tip': 'Health Tips',
  report: 'Report Explanation',
};

export const AI_ASSISTANT_ROUTES = {
  CHAT: '/ai-assistant',
} as const;
