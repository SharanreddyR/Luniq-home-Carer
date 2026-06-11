import { View } from 'react-native';

import { Card, Text } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { formatDate, formatTimeFromISO } from '@/utils/date';

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  icon: string;
  type: string;
}

interface ActivityTimelineProps<T extends TimelineItem> {
  items: T[];
  typeColors: Record<string, string>;
}

export function ActivityTimeline<T extends TimelineItem>({
  items,
  typeColors,
}: ActivityTimelineProps<T>) {
  const { colors } = useTheme();

  return (
    <View>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const dotColor = typeColors[item.type] ?? colors.primary;

        return (
          <View key={item.id} className="flex-row">
            <View className="mr-3 items-center" style={{ width: 20 }}>
              <View
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: dotColor }}
                accessibilityLabel={`${item.type} activity`}
              />
              {!isLast && (
                <View
                  className="mt-1 w-0.5 flex-1"
                  style={{ backgroundColor: colors.border, minHeight: 40 }}
                />
              )}
            </View>
            <Card variant="outlined" padding="sm" className="mb-3 flex-1">
              <View className="flex-row items-start gap-3">
                <Text style={{ fontSize: 18 }} accessibilityLabel={item.title}>
                  {item.icon}
                </Text>
                <View className="flex-1">
                  <Text variant="label">{item.title}</Text>
                  <Text variant="caption" color="muted" className="mt-0.5">
                    {item.description}
                  </Text>
                  <Text variant="caption" color="muted" className="mt-1.5">
                    {formatDate(item.timestamp)} · {formatTimeFromISO(item.timestamp)}
                  </Text>
                </View>
              </View>
            </Card>
          </View>
        );
      })}
    </View>
  );
}
