import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Text } from '@/components/ui';
import { APP_COLORS } from '@/constants/appColors';
import { formatCurrency } from '@/utils/format';
import { useCartStore } from '@/store/useCartStore';

interface CartCheckoutBarProps {
  disabled?: boolean;
  onCheckout: () => void;
  label?: string;
}

export function CartCheckoutBar({
  disabled = false,
  onCheckout,
  label = 'Proceed to Checkout',
}: CartCheckoutBarProps) {
  const insets = useSafeAreaInsets();
  const getTotal = useCartStore((s) => s.getTotal);
  const getItemCount = useCartStore((s) => s.getItemCount);

  const total = getTotal();
  const count = getItemCount();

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
            {count > 0 ? `${count} item${count > 1 ? 's' : ''} in cart` : 'Your cart is empty'}
          </Text>
          <Text variant="h3" style={{ color: count > 0 ? APP_COLORS.accent : APP_COLORS.textMuted }}>
            {count > 0 ? formatCurrency(total) : '—'}
          </Text>
        </View>
        {count > 0 && (
          <View
            className="rounded-full px-3 py-1"
            style={{ backgroundColor: APP_COLORS.accentLight }}
          >
            <Text variant="caption" style={{ color: APP_COLORS.accent, fontWeight: '700' }}>
              🛒 {count}
            </Text>
          </View>
        )}
      </View>
      <Button
        title={label}
        onPress={onCheckout}
        disabled={disabled || count === 0}
        fullWidth
        size="lg"
      />
    </View>
  );
}
