import { View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';

import { Text } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import type { AIAssistantInsight } from '@/types/dashboard';

function AIIcon() {
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={10} stroke="#FFFFFF" strokeWidth={1.5} />
      <Path
        d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"
        stroke="#FFFFFF"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}

interface AIHealthAssistantCardProps {
  insight: AIAssistantInsight;
  onChatPress?: () => void;
}

export function AIHealthAssistantCard({
  insight,
  onChatPress,
}: AIHealthAssistantCardProps) {
  const { tokens } = useTheme();

  return (
    <LinearGradient
      colors={['#1A1A2E', '#2F80ED']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        borderRadius: 18,
        padding: 20,
        ...tokens.shadows.lg,
      }}
    >
      <View className="mb-4 flex-row items-center gap-3">
        <View
          className="h-12 w-12 items-center justify-center rounded-xl"
          style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
        >
          <AIIcon />
        </View>
        <View className="flex-1">
          <Text variant="overline" style={{ color: 'rgba(255,255,255,0.6)' }}>
            AI HEALTH ASSISTANT
          </Text>
          <Text variant="h4" style={{ color: '#FFFFFF', marginTop: 2 }}>
            Luniq AI
          </Text>
        </View>
        <View
          className="rounded-chip px-2.5 py-1"
          style={{ backgroundColor: 'rgba(39,174,96,0.3)' }}
        >
          <Text variant="caption" style={{ color: '#6FCF97', fontWeight: '600' }}>
            {insight.confidence}% confident
          </Text>
        </View>
      </View>

      <Text variant="body" style={{ color: 'rgba(255,255,255,0.9)', lineHeight: 26 }}>
        {insight.message}
      </Text>

      <View
        className="mt-4 rounded-xl p-3.5"
        style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
      >
        <Text variant="caption" style={{ color: 'rgba(255,255,255,0.6)' }}>
          SUGGESTION
        </Text>
        <Text
          variant="bodySmall"
          style={{ color: 'rgba(255,255,255,0.85)', marginTop: 4 }}
        >
          {insight.suggestion}
        </Text>
      </View>

      <View className="mt-5">
        <Pressable onPress={onChatPress}>
          <View
            className="items-center rounded-button py-3.5"
            style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
          >
            <Text variant="button" style={{ color: '#FFFFFF' }}>
              Chat with Luniq AI →
            </Text>
          </View>
        </Pressable>
      </View>
    </LinearGradient>
  );
}
