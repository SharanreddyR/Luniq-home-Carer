import { View } from 'react-native';

import { Text } from './Text';

interface DetailRowProps {
  label: string;
  value: string;
  valueColor?: string;
}

export function DetailRow({ label, value, valueColor }: DetailRowProps) {
  return (
    <View className="flex-row justify-between py-1">
      <Text variant="caption" color="muted">
        {label}
      </Text>
      <Text
        variant="caption"
        style={{
          fontWeight: '600',
          maxWidth: '60%',
          textAlign: 'right',
          color: valueColor,
        }}
      >
        {value}
      </Text>
    </View>
  );
}
