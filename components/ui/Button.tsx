import { Pressable, ActivityIndicator, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { useTheme } from '@/hooks/useTheme';
import { Text } from './Text';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'success';

type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconRight,
  fullWidth = false,
  className = '',
}: ButtonProps) {
  const { colors, tokens } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const sizeConfig = {
    sm: { class: 'px-4 py-2.5 min-h-[40px]', text: 'button' as const },
    md: { class: 'px-6 py-3.5 min-h-[48px]', text: 'button' as const },
    lg: { class: 'px-8 py-4 min-h-[56px]', text: 'bodyLarge' as const },
  };

  const variantStyles: Record<
    ButtonVariant,
    { bg: string; text: string; border: string }
  > = {
    primary: { bg: colors.primary, text: '#FFFFFF', border: 'transparent' },
    secondary: { bg: colors.secondary, text: '#FFFFFF', border: 'transparent' },
    outline: {
      bg: 'transparent',
      text: colors.primary,
      border: colors.primary,
    },
    ghost: {
      bg: 'transparent',
      text: colors.primary,
      border: 'transparent',
    },
    danger: { bg: colors.error, text: '#FFFFFF', border: 'transparent' },
    success: { bg: colors.success, text: '#FFFFFF', border: 'transparent' },
  };

  const style = variantStyles[variant];
  const sizeStyle = sizeConfig[size];
  const hasBorder = variant === 'outline';

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      onPressIn={() => {
        scale.value = withSpring(0.97, { damping: 15 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 15 });
      }}
      style={[
        animatedStyle,
        tokens.shadows[variant === 'primary' ? 'md' : 'none'],
        {
          backgroundColor: style.bg,
          borderColor: style.border,
          borderWidth: hasBorder ? 1.5 : 0,
          opacity: disabled ? 0.45 : 1,
        },
      ]}
      className={`flex-row items-center justify-center rounded-button ${sizeStyle.class} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={style.text} size="small" />
      ) : (
        <View className="flex-row items-center gap-2.5">
          {icon}
          <Text variant={sizeStyle.text} style={{ color: style.text }}>
            {title}
          </Text>
          {iconRight}
        </View>
      )}
    </AnimatedPressable>
  );
}
