import { View, Pressable, ViewProps } from 'react-native';

import { useTheme } from '@/hooks/useTheme';

type CardVariant = 'default' | 'elevated' | 'outlined' | 'filled';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}

const paddingMap = {
  none: '',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-6',
};

export function Card({
  children,
  onPress,
  variant = 'elevated',
  padding = 'md',
  className = '',
  style,
  ...props
}: CardProps) {
  const { colors, tokens } = useTheme();

  const shadowMap = {
    default: tokens.shadows.sm,
    elevated: tokens.shadows.md,
    outlined: tokens.shadows.none,
    filled: tokens.shadows.none,
  };

  const bgMap = {
    default: colors.card,
    elevated: colors.card,
    outlined: colors.card,
    filled: colors.primaryLight,
  };

  const content = (
    <View
      className={`rounded-card ${paddingMap[padding]} ${className}`}
      style={[
        {
          backgroundColor: bgMap[variant],
          borderWidth: variant === 'outlined' ? 1 : 0,
          borderColor: colors.border,
        },
        shadowMap[variant],
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        className="active:opacity-95"
        accessibilityRole="button"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}
