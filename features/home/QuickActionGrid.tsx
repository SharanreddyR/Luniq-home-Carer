import { useState } from 'react';
import { View, Pressable } from 'react-native';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { AppIcon, type AppIconName } from '@/components/icons';
import { useTheme } from '@/hooks/useTheme';
import type { QuickAction } from '@/types/dashboard';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const COLS = 4;
const H_GAP = 10;
const V_GAP = 10;
const TILE_HEIGHT = 104;

function ActionTile({
  action,
  tileWidth,
}: {
  action: QuickAction;
  tileWidth: number;
}) {
  const router = useTypedRouter();
  const { tokens } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const iconName = (action.icon as AppIconName) || 'home';

  return (
    <AnimatedPressable
      onPress={() => router.push(action.route)}
      accessibilityRole="button"
      accessibilityLabel={action.label}
      onPressIn={() => {
        scale.value = withSpring(0.94, { damping: 15 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 15 });
      }}
      style={[animatedStyle, { width: tileWidth, height: TILE_HEIGHT }]}
    >
      <View
        className="h-full items-center justify-center rounded-card"
        style={{
          backgroundColor: action.isEmergency ? action.bgColor : '#FFFFFF',
          borderWidth: action.isEmergency ? 1.5 : 1,
          borderColor: action.isEmergency ? action.color : '#E5E7EB',
          paddingVertical: 10,
          paddingHorizontal: 4,
          ...tokens.shadows.sm,
        }}
      >
        <View
          className="mb-1.5 h-10 w-10 items-center justify-center rounded-xl"
          style={{ backgroundColor: action.bgColor }}
        >
          <AppIcon name={iconName} size={20} color={action.color} />
        </View>
        <Text
          variant="caption"
          className="text-center"
          numberOfLines={2}
          style={{
            color: action.isEmergency ? action.color : '#1F2937',
            fontWeight: action.isEmergency ? '700' : '600',
            fontSize: 10,
            lineHeight: 13,
          }}
        >
          {action.label}
        </Text>
      </View>
    </AnimatedPressable>
  );
}

interface QuickActionGridProps {
  actions: QuickAction[];
}

export function QuickActionGrid({ actions }: QuickActionGridProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const tileWidth =
    containerWidth > 0
      ? (containerWidth - H_GAP * (COLS - 1)) / COLS
      : 0;

  const rows: QuickAction[][] = [];
  for (let i = 0; i < actions.length; i += COLS) {
    rows.push(actions.slice(i, i + COLS));
  }

  return (
    <View
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      {rows.map((row, rowIndex) => (
        <View
          key={`row-${rowIndex}`}
          className="flex-row"
          style={{
            gap: H_GAP,
            marginBottom: rowIndex < rows.length - 1 ? V_GAP : 0,
          }}
        >
          {row.map((action) => (
            <ActionTile key={action.id} action={action} tileWidth={tileWidth} />
          ))}
          {row.length < COLS &&
            Array.from({ length: COLS - row.length }).map((_, i) => (
              <View key={`spacer-${i}`} style={{ width: tileWidth, height: TILE_HEIGHT }} />
            ))}
        </View>
      ))}
    </View>
  );
}
