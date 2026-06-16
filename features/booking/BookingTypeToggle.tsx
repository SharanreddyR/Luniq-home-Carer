import { View, Pressable } from 'react-native';

import { Text } from '@/components/ui';
import { AppIcon } from '@/components/icons';
import { APP_COLORS } from '@/constants/appColors';
import type { BookingType } from '@/types/serviceBooking';

interface BookingTypeToggleProps {
  value: BookingType;
  onChange: (type: BookingType) => void;
  providerLabel?: string;
  instantLabel?: string;
  scheduledLabel?: string;
  accentColor?: string;
  chipBg?: string;
}

export function BookingTypeToggle({
  value,
  onChange,
  providerLabel = 'provider',
  instantLabel = 'Instant Booking',
  scheduledLabel = 'Schedule Visit',
  accentColor = APP_COLORS.accent,
  chipBg = APP_COLORS.chipBg,
}: BookingTypeToggleProps) {
  const options: {
    key: BookingType;
    label: string;
    subtitle: string;
    icon: 'sos' | 'calendar';
  }[] = [
    {
      key: 'instant',
      label: instantLabel,
      subtitle: `${providerLabel} arrives ASAP`,
      icon: 'sos',
    },
    {
      key: 'scheduled',
      label: scheduledLabel,
      subtitle: 'Pick date & time',
      icon: 'calendar',
    },
  ];

  return (
    <View className="flex-row rounded-xl p-1" style={{ backgroundColor: chipBg }}>
      {options.map((option) => {
        const selected = value === option.key;
        return (
          <Pressable
            key={option.key}
            onPress={() => onChange(option.key)}
            className="flex-1"
            accessibilityRole="button"
            accessibilityState={{ selected }}
          >
            <View
              className="items-center rounded-lg px-2 py-2.5"
              style={{ backgroundColor: selected ? '#FFFFFF' : 'transparent' }}
            >
              <AppIcon
                name={option.icon}
                size={18}
                color={selected ? accentColor : '#64748B'}
              />
              <Text
                variant="caption"
                numberOfLines={2}
                style={{
                  color: selected ? accentColor : '#64748B',
                  fontWeight: selected ? '700' : '500',
                  marginTop: 4,
                  fontSize: 11,
                  textAlign: 'center',
                }}
              >
                {option.label}
              </Text>
              <Text
                variant="caption"
                style={{
                  color: selected ? '#64748B' : '#94A3B8',
                  fontSize: 9,
                  marginTop: 1,
                }}
              >
                {option.subtitle}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
