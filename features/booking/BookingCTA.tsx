import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Text } from '@/components/ui';
import { APP_COLORS } from '@/constants/appColors';
import { formatCurrency } from '@/utils/format';

interface BookingCTAProps {
  price: number | null;
  providerName?: string;
  priceLabel?: string;
  disabled?: boolean;
  loading?: boolean;
  onBookNow: () => void;
  label?: string;
}

export function BookingCTA({
  price,
  providerName,
  priceLabel = 'Session Price',
  disabled = false,
  loading = false,
  onBookNow,
  label = 'Book Now',
}: BookingCTAProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute bottom-0 left-0 right-0 px-4 pt-3"
      style={{
        backgroundColor: APP_COLORS.cardBg,
        borderTopWidth: 1,
        borderTopColor: APP_COLORS.border,
        paddingBottom: Math.max(insets.bottom, 16),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      <View className="mb-3 flex-row items-center justify-between">
        <View>
          <Text variant="caption" style={{ color: APP_COLORS.textMuted }}>
            {providerName ? priceLabel : 'Select provider to see price'}
          </Text>
          <Text
            variant="h3"
            style={{ color: providerName ? APP_COLORS.accent : APP_COLORS.textMuted }}
          >
            {price !== null ? formatCurrency(price) : '—'}
          </Text>
        </View>
        {providerName && (
          <View className="max-w-[50%] items-end">
            <Text variant="caption" style={{ color: APP_COLORS.textMuted }}>
              Selected
            </Text>
            <Text variant="label" numberOfLines={1}>
              {providerName}
            </Text>
          </View>
        )}
      </View>
      <Button
        title={label}
        onPress={onBookNow}
        disabled={disabled}
        loading={loading}
        fullWidth
        size="lg"
      />
    </View>
  );
}
