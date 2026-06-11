import { useEffect } from 'react';
import { Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path, Circle } from 'react-native-svg';

import { AI_COLORS } from '@/constants/aiAssistant';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface VoiceInputButtonProps {
  isListening: boolean;
  onPress: () => void;
  disabled?: boolean;
}

export function VoiceInputButton({
  isListening,
  onPress,
  disabled = false,
}: VoiceInputButtonProps) {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (isListening) {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.15, { duration: 600 }),
          withTiming(1, { duration: 600 }),
        ),
        -1,
      );
    } else {
      scale.value = withTiming(1, { duration: 200 });
    }
  }, [isListening, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const color = isListening ? AI_COLORS.voiceActive : AI_COLORS.voiceIdle;

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={disabled}
      style={[
        animatedStyle,
        {
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: isListening ? `${AI_COLORS.voiceActive}18` : AI_COLORS.promptBg,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: isListening ? 2 : 0,
          borderColor: AI_COLORS.voiceActive,
        },
      ]}
      className="active:opacity-80"
    >
      {isListening ? (
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={6} fill={color} />
        </Svg>
      ) : (
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 14a3 3 0 003-3V6a3 3 0 00-6 0v5a3 3 0 003 3z"
            stroke={color}
            strokeWidth={2}
          />
          <Path
            d="M19 11a7 7 0 01-14 0M12 18v3"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </Svg>
      )}
    </AnimatedPressable>
  );
}
