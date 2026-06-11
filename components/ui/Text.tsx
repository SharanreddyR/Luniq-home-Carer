import { Text as RNText, TextProps as RNTextProps, TextStyle } from 'react-native';

import { useTheme } from '@/hooks/useTheme';
import { TypographyVariant } from '@/theme/typography';

interface TextProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: 'primary' | 'secondary' | 'muted' | 'inverse' | 'accent' | 'error' | 'success';
  className?: string;
}

const colorMap = {
  primary: 'text',
  secondary: 'textSecondary',
  muted: 'textMuted',
  inverse: 'text',
  accent: 'primary',
  error: 'error',
  success: 'success',
} as const;

const inverseColors = {
  primary: '#FFFFFF',
  secondary: 'rgba(255,255,255,0.85)',
  muted: 'rgba(255,255,255,0.65)',
  inverse: '#FFFFFF',
  accent: '#FFFFFF',
  error: '#FDEEEE',
  success: '#E8F8EF',
};

export function Text({
  variant = 'body',
  color = 'primary',
  style,
  className,
  ...props
}: TextProps) {
  const { colors, tokens } = useTheme();
  const typographyStyle = tokens.typography[variant];
  const colorKey = colorMap[color];
  const textColor =
    color === 'inverse'
      ? inverseColors.primary
      : colors[colorKey as keyof typeof colors];

  return (
    <RNText
      className={className}
      style={[typographyStyle as TextStyle, { color: textColor }, style]}
      {...props}
    />
  );
}
