import { useEffect } from 'react';
import { View, ViewProps } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

import { useTheme } from '@/hooks/useTheme';

interface SkeletonProps extends ViewProps {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  className?: string;
}

export function Skeleton({
  width = '100%',
  height = 16,
  borderRadius = 10,
  className = '',
  style,
  ...props
}: SkeletonProps) {
  const { colors, isDark } = useTheme();
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 1200 }), -1, true);
  }, [shimmer]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 1], [0.4, 0.8]),
  }));

  const baseColor = isDark ? '#374151' : '#E5E7EB';

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          width,
          height,
          borderRadius,
          backgroundColor: baseColor,
        },
        style,
      ]}
      className={className}
      accessibilityLabel="Loading"
      accessibilityRole="progressbar"
      {...props}
    />
  );
}

/** Skeleton placeholder for a caregiver/appointment card */
export function CardSkeleton() {
  const { colors } = useTheme();

  return (
    <View
      className="rounded-card p-5"
      style={{
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <View className="flex-row gap-4">
        <Skeleton width={56} height={56} borderRadius={28} />
        <View className="flex-1 gap-2">
          <Skeleton width="70%" height={18} />
          <Skeleton width="50%" height={14} />
          <Skeleton width="40%" height={14} />
        </View>
      </View>
      <View className="mt-4 flex-row gap-2">
        <Skeleton width={80} height={28} borderRadius={20} />
        <Skeleton width={80} height={28} borderRadius={20} />
      </View>
    </View>
  );
}

/** Skeleton for dashboard stat widgets */
export function StatSkeleton() {
  const { colors } = useTheme();

  return (
    <View
      className="flex-1 rounded-card p-5"
      style={{
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        minWidth: 140,
      }}
    >
      <Skeleton width="60%" height={14} />
      <Skeleton width="40%" height={28} className="mt-3" />
      <Skeleton width="30%" height={12} className="mt-2" />
    </View>
  );
}

/** Full list skeleton with multiple card placeholders */
export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <View className="gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </View>
  );
}

/** Dashboard skeleton with stats + cards */
export function DashboardSkeleton() {
  return (
    <View className="gap-6">
      <View className="flex-row gap-3">
        <StatSkeleton />
        <StatSkeleton />
      </View>
      <Skeleton width="40%" height={20} />
      <View className="flex-row flex-wrap gap-3">
        <Skeleton width="46%" height={100} borderRadius={18} />
        <Skeleton width="46%" height={100} borderRadius={18} />
        <Skeleton width="46%" height={100} borderRadius={18} />
        <Skeleton width="46%" height={100} borderRadius={18} />
      </View>
      <ListSkeleton count={2} />
    </View>
  );
}
