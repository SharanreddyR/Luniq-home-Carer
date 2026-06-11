import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Text } from '@/components/ui';
import { AI_COLORS, PROMPT_CATEGORY_LABELS } from '@/constants/aiAssistant';
import type { ChatMessage } from '@/types/aiAssistant';

function formatTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function renderMarkdownLite(text: string): React.ReactNode[] {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const content = parts.map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <Text key={j} style={{ fontWeight: '700' }}>
            {part.slice(2, -2)}
          </Text>
        );
      }
      return <Text key={j}>{part}</Text>;
    });

    return (
      <Text key={i} variant="body" style={{ lineHeight: 24, marginBottom: i < lines.length - 1 ? 6 : 0 }}>
        {content}
      </Text>
    );
  });
}

interface ChatBubbleProps {
  message: ChatMessage;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <View className="mb-3 items-end">
        <LinearGradient
          colors={[AI_COLORS.userBubble, '#1A5FBD']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 18,
            borderBottomRightRadius: 4,
            paddingHorizontal: 16,
            paddingVertical: 12,
            maxWidth: '82%',
          }}
        >
          <Text variant="body" style={{ color: '#FFFFFF', lineHeight: 24 }}>
            {message.content}
          </Text>
        </LinearGradient>
        <Text variant="caption" color="muted" className="mt-1 mr-1">
          {formatTime(message.timestamp)}
        </Text>
      </View>
    );
  }

  return (
    <View className="mb-3 items-start">
      <View
        className="rounded-2xl rounded-tl-sm px-4 py-3.5"
        style={{
          backgroundColor: AI_COLORS.assistantBubble,
          borderWidth: 1,
          borderColor: AI_COLORS.assistantBorder,
          maxWidth: '88%',
        }}
      >
        {message.category && (
          <View
            className="mb-2 self-start rounded-full px-2.5 py-0.5"
            style={{ backgroundColor: AI_COLORS.accentLight }}
          >
            <Text variant="caption" style={{ color: AI_COLORS.accent, fontWeight: '600', fontSize: 10 }}>
              {PROMPT_CATEGORY_LABELS[message.category]}
            </Text>
          </View>
        )}
        {renderMarkdownLite(message.content)}
      </View>
      <Text variant="caption" color="muted" className="mt-1 ml-1">
        Luniq AI · {formatTime(message.timestamp)}
      </Text>
    </View>
  );
}
