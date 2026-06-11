import { View, TextInput, Pressable } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Text } from '@/components/ui';
import { AI_COLORS } from '@/constants/aiAssistant';
import { VoiceInputButton } from './VoiceInputButton';

interface ChatInputBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onVoicePress: () => void;
  onAttachPress: () => void;
  isListening?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

function AttachIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"
        stroke={AI_COLORS.textSecondary}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function SendIcon({ active }: { active: boolean }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
        stroke={active ? '#FFFFFF' : AI_COLORS.textMuted}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ChatInputBar({
  value,
  onChangeText,
  onSend,
  onVoicePress,
  onAttachPress,
  isListening = false,
  disabled = false,
  placeholder = 'Ask about your health...',
}: ChatInputBarProps) {
  const canSend = value.trim().length > 0 && !disabled;

  return (
    <View
      className="px-4 pb-2 pt-2"
      style={{
        backgroundColor: AI_COLORS.surface,
        borderTopWidth: 1,
        borderTopColor: AI_COLORS.assistantBorder,
      }}
    >
      {isListening && (
        <View
          className="mb-2 flex-row items-center justify-center rounded-xl py-2"
          style={{ backgroundColor: `${AI_COLORS.voiceActive}12` }}
        >
          <View
            className="mr-2 h-2 w-2 rounded-full"
            style={{ backgroundColor: AI_COLORS.voiceActive }}
          />
          <Text variant="caption" style={{ color: AI_COLORS.voiceActive, fontWeight: '600' }}>
            Listening... tap mic to stop
          </Text>
        </View>
      )}

      <View className="flex-row items-end gap-2">
        <Pressable
          onPress={onAttachPress}
          disabled={disabled}
          className="mb-1.5 h-10 w-10 items-center justify-center rounded-full active:opacity-70"
          style={{ backgroundColor: AI_COLORS.background }}
        >
          <AttachIcon />
        </Pressable>

        <View
          className="flex-1 flex-row items-end rounded-2xl px-4"
          style={{
            backgroundColor: AI_COLORS.background,
            borderWidth: 1,
            borderColor: AI_COLORS.inputBorder,
            minHeight: 48,
            maxHeight: 120,
          }}
        >
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={AI_COLORS.textMuted}
            multiline
            editable={!disabled && !isListening}
            style={{
              flex: 1,
              fontSize: 16,
              lineHeight: 22,
              color: AI_COLORS.text,
              paddingVertical: 12,
              maxHeight: 100,
            }}
            onSubmitEditing={canSend ? onSend : undefined}
          />
        </View>

        <VoiceInputButton
          isListening={isListening}
          onPress={onVoicePress}
          disabled={disabled}
        />

        <Pressable
          onPress={onSend}
          disabled={!canSend}
          className="mb-1.5 active:opacity-80"
        >
          <View
            className="h-10 w-10 items-center justify-center rounded-full"
            style={{
              backgroundColor: canSend ? AI_COLORS.userBubble : AI_COLORS.background,
            }}
          >
            <SendIcon active={canSend} />
          </View>
        </Pressable>
      </View>
    </View>
  );
}
