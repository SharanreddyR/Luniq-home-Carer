import { useEffect } from 'react';
import { View, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { EMERGENCY_COLORS } from '@/constants/emergency';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface SOSPulseButtonProps {
  onPress: () => void;
  label?: string;
}

export function SOSPulseButton({
  onPress,
  label = 'EMERGENCY SOS',
}: SOSPulseButtonProps) {
  const scale = useSharedValue(1);
  const pulse = useSharedValue(1);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 1000, easing: Easing.out(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.in(Easing.ease) }),
      ),
      -1,
      false,
    );
    opacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 1000 }),
        withTiming(0.5, { duration: 0 }),
      ),
      -1,
      false,
    );
  }, [pulse, opacity]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: opacity.value,
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View className="items-center">
      <View className="items-center justify-center" style={{ width: 140, height: 140 }}>
        <Animated.View
          style={[
            pulseStyle,
            {
              position: 'absolute',
              width: 140,
              height: 140,
              borderRadius: 70,
              backgroundColor: EMERGENCY_COLORS.primary,
            },
          ]}
        />
        <AnimatedPressable
          onPress={onPress}
          onPressIn={() => {
            scale.value = withTiming(0.95, { duration: 100 });
          }}
          onPressOut={() => {
            scale.value = withTiming(1, { duration: 150 });
          }}
          style={[
            buttonStyle,
            {
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: EMERGENCY_COLORS.primary,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: EMERGENCY_COLORS.primaryDark,
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.4,
              shadowRadius: 12,
              elevation: 10,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Emergency SOS. Tap to call ambulance"
          accessibilityHint="Activates emergency ambulance dispatch"
        >
          <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '900', letterSpacing: 1 }}>
            SOS
          </Text>
        </AnimatedPressable>
      </View>
      <Text
        variant="label"
        style={{
          color: EMERGENCY_COLORS.primary,
          marginTop: 12,
          fontWeight: '700',
          fontSize: 16,
        }}
      >
        {label}
      </Text>
      <Text variant="caption" color="muted" className="mt-1">
        Tap for immediate help
      </Text>
    </View>
  );
}
