import { useState } from 'react';
import { View, Pressable, Image, type ImageSourcePropType } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { AppIcon, type AppIconName } from '@/components/icons';
import { APP_COLORS } from '@/constants/appColors';
import { getQuickActionImage } from '@/constants/quickActions';
import { useTheme } from '@/hooks/useTheme';
import type { QuickAction } from '@/types/dashboard';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const COLS = 2;
const H_GAP = 14;
const V_GAP = 14;
const IMAGE_HEIGHT = 132;

function ServiceActionCard({ action, width }: { action: QuickAction; width: number }) {
  const router = useTypedRouter();
  const { tokens } = useTheme();
  const scale = useSharedValue(1);
  const iconName = (action.icon as AppIconName) || 'home';
  const imageSource: ImageSourcePropType = getQuickActionImage(action.id);
  const badgeColor = action.isEmergency ? '#DC2626' : APP_COLORS.accent;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={() => router.push(action.route)}
      accessibilityRole="button"
      accessibilityLabel={`${action.label}, ${action.subtitle}`}
      onPressIn={() => {
        scale.value = withSpring(0.97, { damping: 18 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 18 });
      }}
      style={[animatedStyle, { width }]}
    >
      <View
        style={{
          borderRadius: 20,
          backgroundColor: APP_COLORS.cardBg,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: action.isEmergency ? '#FECACA' : APP_COLORS.headerBorder,
          ...tokens.shadows.lg,
        }}
      >
        <View style={{ height: IMAGE_HEIGHT, backgroundColor: APP_COLORS.chipBg }}>
          <Image
            source={imageSource}
            style={{ width: '100%', height: IMAGE_HEIGHT }}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(15, 23, 42, 0.55)']}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: 56,
            }}
          />
        </View>

        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 14,
            paddingBottom: 16,
            minHeight: 96,
            backgroundColor: APP_COLORS.cardBg,
          }}
        >
          <Text
            variant="label"
            numberOfLines={1}
            style={{ color: APP_COLORS.text, fontWeight: '900', fontSize: 16 }}
          >
            {action.label}
          </Text>
          <Text
            variant="caption"
            numberOfLines={2}
            style={{
              color: APP_COLORS.textMuted,
              marginTop: 5,
              lineHeight: 19,
              paddingRight: 48,
              fontWeight: '500',
            }}
          >
            {action.subtitle}
          </Text>

          <View
            style={{
              position: 'absolute',
              bottom: 14,
              right: 14,
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: badgeColor,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 3,
              borderColor: '#FFFFFF',
              ...tokens.shadows.md,
            }}
          >
            <AppIcon name={iconName} size={18} color="#FFFFFF" />
          </View>
        </View>
      </View>
    </AnimatedPressable>
  );
}

interface QuickActionGridProps {
  actions: QuickAction[];
}

export function QuickActionGrid({ actions }: QuickActionGridProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const cardWidth =
    containerWidth > 0 ? (containerWidth - H_GAP * (COLS - 1)) / COLS : 0;

  const rows: QuickAction[][] = [];
  for (let i = 0; i < actions.length; i += COLS) {
    rows.push(actions.slice(i, i + COLS));
  }

  return (
    <View onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}>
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
            <ServiceActionCard key={action.id} action={action} width={cardWidth} />
          ))}
          {row.length < COLS &&
            Array.from({ length: COLS - row.length }).map((_, i) => (
              <View key={`spacer-${i}`} style={{ width: cardWidth }} />
            ))}
        </View>
      ))}
    </View>
  );
}
