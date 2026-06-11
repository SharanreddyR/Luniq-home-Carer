import { Pressable, View } from 'react-native';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';

import { Text } from '@/components/ui';
import { EMERGENCY_COLORS, MIN_SOS_TOUCH_TARGET } from '@/constants/emergency';
import type { SOSAction } from '@/types/emergency';

function ActionIcon({ type, color }: { type: string; color: string }) {
  const s = 28;
  switch (type) {
    case 'ambulance':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={1} y={8} width={22} height={10} rx={2} stroke={color} strokeWidth={2} />
          <Path d="M12 11v3M10.5 12.5h3" stroke={color} strokeWidth={2} strokeLinecap="round" />
        </Svg>
      );
    case 'doctor':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={8} r={4} stroke={color} strokeWidth={2} />
          <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={color} strokeWidth={2} />
        </Svg>
      );
    case 'video':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={2} y={6} width={14} height={12} rx={2} stroke={color} strokeWidth={2} />
          <Path d="M16 10l6-3v10l-6-3" stroke={color} strokeWidth={2} />
        </Svg>
      );
    case 'location':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
            stroke={color}
            strokeWidth={2}
          />
          <Circle cx={12} cy={9} r={2.5} stroke={color} strokeWidth={2} />
        </Svg>
      );
    case 'records':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={4} y={2} width={16} height={20} rx={2} stroke={color} strokeWidth={2} />
          <Line x1={8} y1={8} x2={16} y2={8} stroke={color} strokeWidth={2} />
          <Line x1={8} y1={12} x2={16} y2={12} stroke={color} strokeWidth={2} />
          <Line x1={8} y1={16} x2={13} y2={16} stroke={color} strokeWidth={2} />
        </Svg>
      );
    default:
      return null;
  }
}

interface SOSActionButtonProps {
  action: SOSAction;
  onPress: () => void;
}

export function SOSActionButton({ action, onPress }: SOSActionButtonProps) {
  const isPrimary = action.isPrimary;

  return (
    <Pressable
      onPress={onPress}
      className="active:opacity-90"
      accessibilityRole="button"
      accessibilityLabel={`${action.label}. ${action.subtitle}`}
    >
      <View
        className="flex-row items-center rounded-2xl px-5"
        style={{
          backgroundColor: isPrimary ? EMERGENCY_COLORS.primary : EMERGENCY_COLORS.card,
          borderWidth: isPrimary ? 0 : 1.5,
          borderColor: isPrimary ? 'transparent' : EMERGENCY_COLORS.primaryLight,
          minHeight: MIN_SOS_TOUCH_TARGET,
          paddingVertical: 16,
          shadowColor: isPrimary ? EMERGENCY_COLORS.primary : '#000',
          shadowOffset: { width: 0, height: isPrimary ? 4 : 1 },
          shadowOpacity: isPrimary ? 0.25 : 0.05,
          shadowRadius: isPrimary ? 8 : 4,
          elevation: isPrimary ? 6 : 2,
        }}
      >
        <View
          className="mr-4 h-14 w-14 items-center justify-center rounded-xl"
          style={{
            backgroundColor: isPrimary
              ? 'rgba(255,255,255,0.2)'
              : EMERGENCY_COLORS.primaryLight,
          }}
        >
          <ActionIcon
            type={action.icon}
            color={isPrimary ? '#FFFFFF' : EMERGENCY_COLORS.primary}
          />
        </View>
        <View className="flex-1">
          <Text
            variant="h4"
            style={{
              color: isPrimary ? '#FFFFFF' : EMERGENCY_COLORS.text,
              fontWeight: '700',
            }}
          >
            {action.label}
          </Text>
          <Text
            variant="bodySmall"
            style={{
              color: isPrimary ? 'rgba(255,255,255,0.85)' : EMERGENCY_COLORS.textMuted,
              marginTop: 2,
            }}
          >
            {action.subtitle}
          </Text>
        </View>
        <Text
          style={{
            color: isPrimary ? '#FFFFFF' : EMERGENCY_COLORS.primary,
            fontSize: 22,
            fontWeight: '600',
          }}
        >
          →
        </Text>
      </View>
    </Pressable>
  );
}
