import { View, Pressable, ScrollView } from 'react-native';

import { Card, Text } from '@/components/ui';
import { formatTime } from '@/utils/date';
import { useTheme } from '@/hooks/useTheme';
import type { TimeSlot } from '@/types/serviceBooking';

const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    key: d.toISOString().split('T')[0],
    day: d.toLocaleDateString('en-US', { weekday: 'short' }),
    date: d.getDate(),
    month: d.toLocaleDateString('en-US', { month: 'short' }),
  };
});

interface ScheduleVisitPickerProps {
  selectedDate: string | null;
  selectedSlot: string | null;
  timeSlots: TimeSlot[];
  onSelectDate: (date: string) => void;
  onSelectSlot: (slot: string) => void;
  title?: string;
  accentColor?: string;
}

export function ScheduleVisitPicker({
  selectedDate,
  selectedSlot,
  timeSlots,
  onSelectDate,
  onSelectSlot,
  title = 'Schedule Visit',
  accentColor,
}: ScheduleVisitPickerProps) {
  const { colors } = useTheme();
  const primary = accentColor ?? colors.primary;

  return (
    <Card variant="elevated" padding="sm">
      <Text variant="label" className="mb-3" style={{ fontWeight: '700' }}>
        {title}
      </Text>

      <Text variant="label" color="muted" className="mb-3">
        Select Date
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-2.5 pb-1"
      >
        {DATES.map((d) => {
          const isSelected = selectedDate === d.key;
          return (
            <Pressable key={d.key} onPress={() => onSelectDate(d.key)}>
              <View
                className="items-center rounded-xl px-4 py-3"
                style={{
                  backgroundColor: isSelected ? colors.primary : colors.card,
                  borderWidth: 1,
                  borderColor: isSelected ? colors.primary : colors.border,
                  minWidth: 64,
                }}
              >
                <Text
                  variant="caption"
                  style={{
                    color: isSelected ? '#FFFFFF' : colors.textMuted,
                    fontWeight: '600',
                  }}
                >
                  {d.day}
                </Text>
                <Text
                  variant="h4"
                  style={{
                    color: isSelected ? '#FFFFFF' : colors.text,
                    marginTop: 2,
                  }}
                >
                  {d.date}
                </Text>
                <Text
                  variant="caption"
                  style={{ color: isSelected ? 'rgba(255,255,255,0.7)' : colors.textMuted }}
                >
                  {d.month}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      {selectedDate && (
        <>
          <Text variant="label" color="muted" className="mb-3 mt-5">
            Select Time
          </Text>
          <View className="flex-row flex-wrap gap-2.5">
            {timeSlots.map((slot) => {
              const isSelected = selectedSlot === slot.time;
              const disabled = !slot.available;
              return (
                <Pressable
                  key={slot.id}
                  onPress={() => !disabled && onSelectSlot(slot.time)}
                  disabled={disabled}
                >
                  <View
                    className="rounded-xl px-4 py-2.5"
                    style={{
                      backgroundColor: disabled
                        ? '#F3F4F6'
                        : isSelected
                          ? primary
                          : colors.card,
                      borderWidth: 1,
                      borderColor: isSelected
                        ? primary
                        : colors.border,
                      opacity: disabled ? 0.5 : 1,
                    }}
                  >
                    <Text
                      variant="label"
                      style={{
                        color: disabled
                          ? colors.textMuted
                          : isSelected
                            ? '#FFFFFF'
                            : colors.text,
                      }}
                    >
                      {formatTime(slot.time)}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </>
      )}
    </Card>
  );
}
