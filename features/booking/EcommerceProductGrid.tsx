import { useState } from 'react';
import { View, Pressable, Image, ScrollView, useWindowDimensions } from 'react-native';

import { Text } from '@/components/ui';
import { APP_COLORS } from '@/constants/appColors';
import { getDeviceImage } from '@/constants/deviceImages';
import { formatCurrency } from '@/utils/format';
import { useCartStore } from '@/store/useCartStore';
import type { CatalogProduct } from '@/types/serviceBooking';

interface EcommerceProductGridProps {
  products: CatalogProduct[];
}

export function EcommerceProductGrid({ products }: EcommerceProductGridProps) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 32 - 12) / 2;
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { items, addItem, updateQuantity } = useCartStore();

  const categories = [...new Set(products.map((p) => p.category))];
  const filtered = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  const getQty = (id: string) =>
    items.find((i) => i.product.id === id)?.quantity ?? 0;

  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        <View className="flex-row gap-2 pr-4">
          <Pressable onPress={() => setActiveCategory(null)}>
            <View
              className="rounded-full px-3.5 py-1.5"
              style={{
                backgroundColor: !activeCategory ? APP_COLORS.accent : APP_COLORS.chipBg,
              }}
            >
              <Text
                variant="caption"
                style={{
                  color: !activeCategory ? '#FFF' : APP_COLORS.textMuted,
                  fontWeight: '600',
                }}
              >
                All
              </Text>
            </View>
          </Pressable>
          {categories.map((cat) => (
            <Pressable key={cat} onPress={() => setActiveCategory(cat)}>
              <View
                className="rounded-full px-3.5 py-1.5"
                style={{
                  backgroundColor: activeCategory === cat ? APP_COLORS.accent : APP_COLORS.chipBg,
                }}
              >
                <Text
                  variant="caption"
                  style={{
                    color: activeCategory === cat ? '#FFF' : APP_COLORS.textMuted,
                    fontWeight: '600',
                  }}
                >
                  {cat}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View className="flex-row flex-wrap" style={{ gap: 12 }}>
        {filtered.map((product) => {
          const qty = getQty(product.id);
          const price = product.purchasePrice ?? 0;
          const localImage = getDeviceImage(product.id);

          return (
            <View
              key={product.id}
              style={{
                width: cardWidth,
                backgroundColor: APP_COLORS.cardBg,
                borderRadius: 16,
                overflow: 'hidden',
                borderWidth: 1,
                borderColor: APP_COLORS.border,
              }}
            >
              <View
                style={{
                  height: cardWidth * 0.85,
                  backgroundColor: '#FFFFFF',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 8,
                }}
              >
                {localImage ? (
                  <Image
                    source={localImage}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="contain"
                  />
                ) : product.imageUrl ? (
                  <Image
                    source={{ uri: product.imageUrl }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="contain"
                  />
                ) : null}
                {product.discount != null && product.discount > 0 && (
                  <View
                    className="absolute left-2 top-2 rounded px-2 py-0.5"
                    style={{ backgroundColor: APP_COLORS.accent }}
                  >
                    <Text variant="caption" style={{ color: '#FFF', fontWeight: '700', fontSize: 10 }}>
                      {product.discount}% OFF
                    </Text>
                  </View>
                )}
              </View>

              <View className="p-3">
                <Text variant="caption" color="muted" numberOfLines={1}>
                  {product.brand}
                </Text>
                <Text variant="label" numberOfLines={2} style={{ fontWeight: '700', minHeight: 36 }}>
                  {product.name}
                </Text>

                <View className="mt-1 flex-row items-baseline gap-1.5">
                  <Text variant="label" style={{ color: APP_COLORS.accent, fontWeight: '800' }}>
                    {formatCurrency(price)}
                  </Text>
                  {product.mrp && (
                    <Text
                      variant="caption"
                      style={{ color: '#9CA3AF', textDecorationLine: 'line-through' }}
                    >
                      {formatCurrency(product.mrp)}
                    </Text>
                  )}
                </View>

                {qty === 0 ? (
                  <Pressable
                    onPress={() => addItem(product)}
                    className="mt-2.5 items-center rounded-xl py-2"
                    style={{ backgroundColor: APP_COLORS.accent }}
                  >
                    <Text variant="caption" style={{ color: '#FFF', fontWeight: '700' }}>
                      Add to Cart
                    </Text>
                  </Pressable>
                ) : (
                  <View
                    className="mt-2.5 flex-row items-center justify-between rounded-xl px-2 py-1.5"
                    style={{
                      backgroundColor: APP_COLORS.accentLight,
                      borderWidth: 1,
                      borderColor: APP_COLORS.accent,
                    }}
                  >
                    <Pressable
                      onPress={() => updateQuantity(product.id, qty - 1)}
                      className="h-7 w-7 items-center justify-center rounded-lg"
                      style={{ backgroundColor: '#FFFFFF' }}
                    >
                      <Text variant="label" style={{ color: APP_COLORS.accent, fontWeight: '700' }}>
                        −
                      </Text>
                    </Pressable>
                    <Text variant="label" style={{ fontWeight: '700', color: APP_COLORS.accent }}>
                      {qty}
                    </Text>
                    <Pressable
                      onPress={() => updateQuantity(product.id, qty + 1)}
                      className="h-7 w-7 items-center justify-center rounded-lg"
                      style={{ backgroundColor: APP_COLORS.accent }}
                    >
                      <Text variant="label" style={{ color: '#FFF', fontWeight: '700' }}>
                        +
                      </Text>
                    </Pressable>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
