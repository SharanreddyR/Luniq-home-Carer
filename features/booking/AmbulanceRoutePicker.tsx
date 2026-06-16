import { View, Pressable } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

import { Text, Input } from '@/components/ui';
import { APP_COLORS } from '@/constants/appColors';
import { formatCurrency } from '@/utils/format';
import { getBaseRouteEstimate } from '@/utils/ambulanceFare';

interface AmbulanceRoutePickerProps {
  pickup: string;
  drop: string;
  onPickupChange: (text: string) => void;
  onDropChange: (text: string) => void;
  onUseDemoRoute?: () => void;
}

function LocationIcon({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
        stroke={color}
        strokeWidth={1.8}
      />
      <Circle cx={12} cy={9} r={2.5} stroke={color} strokeWidth={1.8} />
    </Svg>
  );
}

function PinIcon({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12h14M12 5l7 7-7 7" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

export function AmbulanceRoutePicker({
  pickup,
  drop,
  onPickupChange,
  onDropChange,
  onUseDemoRoute,
}: AmbulanceRoutePickerProps) {
  const routeEstimate = getBaseRouteEstimate(pickup, drop);

  return (
    <View>
      <Input
        label="Pickup Location"
        placeholder="e.g. BTM Layout, Bengaluru"
        value={pickup}
        onChangeText={onPickupChange}
        leftIcon={<LocationIcon color={APP_COLORS.accent} />}
      />

      <View className="mt-3">
        <Input
          label="Drop Location"
          placeholder="e.g. Silk Board Junction, Bengaluru"
          value={drop}
          onChangeText={onDropChange}
          leftIcon={<PinIcon color={APP_COLORS.accent} />}
        />
      </View>

      {onUseDemoRoute && (
        <Pressable
          onPress={onUseDemoRoute}
          className="mt-2 active:opacity-70"
        >
          <Text variant="caption" style={{ color: APP_COLORS.accent, fontWeight: '600' }}>
            Use demo route: BTM Layout → Silk Board
          </Text>
        </Pressable>
      )}

      {routeEstimate && (
        <View
          className="mt-4 rounded-xl px-4 py-3"
          style={{
            backgroundColor: APP_COLORS.accentLight,
            borderWidth: 1,
            borderColor: `${APP_COLORS.accent}30`,
          }}
        >
          <Text variant="caption" style={{ color: APP_COLORS.accent, fontWeight: '700' }}>
            ROUTE ESTIMATE
          </Text>
          <Text variant="label" className="mt-1" style={{ fontWeight: '700' }}>
            {routeEstimate.routeLabel}
          </Text>
          <View className="mt-2 flex-row items-center justify-between">
            <Text variant="caption" color="muted">
              {routeEstimate.distanceKm} km · ~{routeEstimate.durationMins} min
            </Text>
            <Text variant="label" style={{ color: APP_COLORS.accentDark, fontWeight: '800' }}>
              from {formatCurrency(routeEstimate.baseFare)}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
