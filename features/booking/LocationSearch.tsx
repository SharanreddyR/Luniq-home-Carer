import { View, Pressable } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

import { Text, Input } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';

interface LocationSearchProps {
  value: string;
  onChangeText: (text: string) => void;
  onUseCurrentLocation?: () => void;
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

export function LocationSearch({
  value,
  onChangeText,
  onUseCurrentLocation,
}: LocationSearchProps) {
  const { colors } = useTheme();

  return (
    <View>
      <Input
        label="Service Location"
        placeholder="Search with address"
        value={value}
        onChangeText={onChangeText}
        leftIcon={<LocationIcon color={colors.primary} />}
      />
      {onUseCurrentLocation && (
        <Pressable
          onPress={onUseCurrentLocation}
          className="mt-2 flex-row items-center gap-2 active:opacity-70"
        >
          <LocationIcon color={colors.primary} />
          <Text variant="label" style={{ color: colors.primary }}>
            Use current location
          </Text>
        </Pressable>
      )}
    </View>
  );
}
