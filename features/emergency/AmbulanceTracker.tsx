import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Svg, { Path, Rect } from 'react-native-svg';

import { Text } from '@/components/ui';
import { EMERGENCY_COLORS } from '@/constants/emergency';
import type { AmbulanceTracking } from '@/types/emergency';

const STATUS_STEPS: { key: AmbulanceTracking['status']; label: string }[] = [
  { key: 'dispatched', label: 'Dispatched' },
  { key: 'en_route', label: 'En Route' },
  { key: 'arriving', label: 'Arriving' },
  { key: 'arrived', label: 'Arrived' },
];

function AmbulanceIcon() {
  return (
    <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
      <Rect x={1} y={8} width={22} height={10} rx={2} fill={EMERGENCY_COLORS.primary} />
      <Path d="M12 11v3M10.5 12.5h3" stroke="#FFF" strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

interface AmbulanceTrackerProps {
  tracking: AmbulanceTracking;
}

export function AmbulanceTracker({ tracking }: AmbulanceTrackerProps) {
  const progress = useSharedValue(0);
  const currentStepIndex = STATUS_STEPS.findIndex((s) => s.key === tracking.status);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [progress]);

  const dotStyle = useAnimatedStyle(() => ({
    opacity: 0.4 + progress.value * 0.6,
  }));

  return (
    <View>
      {/* ETA Banner */}
      <View
        className="mb-6 items-center rounded-2xl py-6"
        style={{ backgroundColor: EMERGENCY_COLORS.primary }}
      >
        <Text variant="overline" style={{ color: 'rgba(255,255,255,0.7)' }}>
          ESTIMATED ARRIVAL
        </Text>
        <Text
          variant="display"
          style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 48 }}
        >
          {tracking.eta}
        </Text>
        <Text variant="body" style={{ color: 'rgba(255,255,255,0.85)' }}>
          {tracking.distance} away · {tracking.ambulanceName}
        </Text>
      </View>

      {/* Progress Steps */}
      <View className="mb-6 flex-row justify-between px-2">
        {STATUS_STEPS.map((step, index) => {
          const isActive = index <= currentStepIndex;
          const isCurrent = index === currentStepIndex;
          return (
            <View key={step.key} className="flex-1 items-center">
              <View
                className="h-4 w-4 rounded-full"
                style={{
                  backgroundColor: isActive
                    ? EMERGENCY_COLORS.primary
                    : '#E5E7EB',
                  borderWidth: isCurrent ? 3 : 0,
                  borderColor: EMERGENCY_COLORS.primaryLight,
                }}
              />
              <Text
                variant="caption"
                style={{
                  color: isActive
                    ? EMERGENCY_COLORS.primary
                    : EMERGENCY_COLORS.textMuted,
                  marginTop: 6,
                  fontWeight: isCurrent ? '700' : '400',
                  textAlign: 'center',
                  fontSize: 11,
                }}
              >
                {step.label}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Map Placeholder */}
      <View
        className="mb-6 overflow-hidden rounded-2xl"
        style={{
          height: 200,
          backgroundColor: '#FEE2E2',
          borderWidth: 1,
          borderColor: EMERGENCY_COLORS.primaryLight,
        }}
      >
        <View className="flex-1 items-center justify-center">
          <Animated.View style={dotStyle}>
            <AmbulanceIcon />
          </Animated.View>
          <Text
            variant="caption"
            style={{ color: EMERGENCY_COLORS.primary, marginTop: 12, fontWeight: '600' }}
          >
            Live tracking active
          </Text>
        </View>
        {/* Route line mock */}
        <View
          style={{
            position: 'absolute',
            bottom: 40,
            left: 30,
            right: 30,
            height: 3,
            backgroundColor: EMERGENCY_COLORS.primary,
            borderRadius: 2,
            opacity: 0.4,
          }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: 34,
            left: '60%',
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: EMERGENCY_COLORS.primary,
          }}
        />
      </View>

      {/* Details */}
      <View className="gap-3">
        <TrackerRow label="Current Location" value={tracking.currentLocation} />
        <TrackerRow label="Destination" value={tracking.destination} />
        <TrackerRow label="Vehicle" value={tracking.vehicleNumber} />
        <TrackerRow label="Driver" value={`${tracking.driverName} · ${tracking.driverPhone}`} />
      </View>
    </View>
  );
}

function TrackerRow({ label, value }: { label: string; value: string }) {
  return (
    <View
      className="flex-row justify-between rounded-xl p-4"
      style={{ backgroundColor: '#F9FAFB' }}
    >
      <Text variant="bodySmall" color="muted">
        {label}
      </Text>
      <Text
        variant="bodySmall"
        className="max-w-[55%] text-right"
        style={{ fontWeight: '600' }}
      >
        {value}
      </Text>
    </View>
  );
}
