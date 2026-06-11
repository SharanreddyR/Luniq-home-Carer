import { View, Pressable } from 'react-native';

import { Text } from './Text';
import { statusColors, StatusColorKey } from '@/theme/colors';
import { useTheme } from '@/hooks/useTheme';

type ChipSize = 'sm' | 'md' | 'lg';

interface StatusChipProps {
  status: StatusColorKey;
  label?: string;
  size?: ChipSize;
  selected?: boolean;
  onPress?: () => void;
  icon?: React.ReactNode;
}

const defaultLabels: Partial<Record<StatusColorKey, string>> = {
  scheduled: 'Scheduled',
  confirmed: 'Confirmed',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  stable: 'Stable',
  improving: 'Improving',
  critical: 'Critical',
  attention: 'Needs Attention',
};

const sizeConfig = {
  sm: { padding: 'px-3 py-1.5', text: 'caption' as const, dot: 6 },
  md: { padding: 'px-4 py-2', text: 'label' as const, dot: 8 },
  lg: { padding: 'px-5 py-2.5', text: 'bodySmall' as const, dot: 10 },
};

export function StatusChip({
  status,
  label,
  size = 'md',
  selected = false,
  onPress,
  icon,
}: StatusChipProps) {
  const { isDark } = useTheme();
  const colors = statusColors[status];
  const config = sizeConfig[size];
  const displayLabel = label ?? defaultLabels[status] ?? status;

  const content = (
    <View
      className={`flex-row items-center rounded-chip ${config.padding}`}
      style={{
        backgroundColor: selected
          ? colors.text
          : isDark
            ? `${colors.text}18`
            : colors.bg,
        borderWidth: selected ? 0 : 1,
        borderColor: isDark ? 'transparent' : colors.bg,
      }}
    >
      {icon ?? (
        <View
          className="mr-2 rounded-full"
          style={{
            width: config.dot,
            height: config.dot,
            backgroundColor: selected ? '#FFFFFF' : colors.dot,
          }}
        />
      )}
      <Text
        variant={config.text}
        style={{
          color: selected ? '#FFFFFF' : colors.text,
          fontWeight: '600',
        }}
      >
        {displayLabel}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} className="active:opacity-80">
        {content}
      </Pressable>
    );
  }

  return content;
}

/** Horizontal filter row of status chips */
interface StatusChipGroupProps {
  options: { status: StatusColorKey; label?: string }[];
  selected: StatusColorKey | null;
  onSelect: (status: StatusColorKey) => void;
}

export function StatusChipGroup({
  options,
  selected,
  onSelect,
}: StatusChipGroupProps) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {options.map((option) => (
        <StatusChip
          key={option.status}
          status={option.status}
          label={option.label}
          size="sm"
          selected={selected === option.status}
          onPress={() => onSelect(option.status)}
        />
      ))}
    </View>
  );
}
