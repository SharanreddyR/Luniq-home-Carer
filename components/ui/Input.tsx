import { useState } from 'react';
import { TextInput, View, TextInputProps, Pressable } from 'react-native';

import { Text } from './Text';
import { useTheme } from '@/hooks/useTheme';

interface InputProps extends TextInputProps {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  required?: boolean;
  className?: string;
}

export function Input({
  label,
  hint,
  error,
  leftIcon,
  rightIcon,
  required = false,
  className = '',
  style,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? colors.error
    : focused
      ? colors.primary
      : colors.border;

  return (
    <View className={`gap-2 ${className}`}>
      {label && (
        <View className="flex-row items-center gap-1">
          <Text variant="label" color="secondary">
            {label}
          </Text>
          {required && (
            <Text variant="caption" style={{ color: colors.error }}>
              *
            </Text>
          )}
        </View>
      )}

      <View
        className="flex-row items-center rounded-input border px-4"
        style={{
          backgroundColor: colors.surface,
          borderColor,
          borderWidth: focused ? 2 : 1,
          minHeight: 52,
        }}
      >
        {leftIcon && <View className="mr-3">{leftIcon}</View>}

        <TextInput
          placeholderTextColor={colors.textMuted}
          style={[
            {
              flex: 1,
              fontSize: 17,
              lineHeight: 26,
              color: colors.text,
              paddingVertical: 12,
            },
            style,
          ]}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          accessibilityLabel={label}
          {...props}
        />

        {rightIcon && <View className="ml-3">{rightIcon}</View>}
      </View>

      {error && (
        <Text variant="caption" style={{ color: colors.error }}>
          {error}
        </Text>
      )}
      {hint && !error && (
        <Text variant="caption" color="muted">
          {hint}
        </Text>
      )}
    </View>
  );
}

interface SearchInputProps extends Omit<InputProps, 'leftIcon'> {
  onClear?: () => void;
}

export function SearchInput({ onClear, value, ...props }: SearchInputProps) {
  return (
    <Input
      leftIcon={
        <Text variant="body" color="muted">
          🔍
        </Text>
      }
      rightIcon={
        value && onClear ? (
          <Pressable onPress={onClear} hitSlop={8}>
            <Text variant="body" color="muted">
              ✕
            </Text>
          </Pressable>
        ) : undefined
      }
      value={value}
      placeholder="Search..."
      returnKeyType="search"
      {...props}
    />
  );
}
