import { useState } from 'react';
import { View, Pressable, ScrollView, Image, useWindowDimensions } from 'react-native';

import { Text } from '@/components/ui';
import { APP_COLORS } from '@/constants/appColors';
import { getDeviceImage } from '@/constants/deviceImages';
import { formatCurrency } from '@/utils/format';
import type { CatalogProduct, CatalogMode } from '@/types/serviceBooking';

interface ProductCatalogProps {
  products: CatalogProduct[];
  mode: CatalogMode;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onModeChange?: (mode: CatalogMode) => void;
  showModeToggle?: boolean;
  rentOnly?: boolean;
  accentColor?: string;
  chipBg?: string;
}

export function ProductCatalog({
  products,
  mode,
  selectedId,
  onSelect,
  onModeChange,
  showModeToggle = false,
  rentOnly = false,
  accentColor = APP_COLORS.accent,
  chipBg = APP_COLORS.chipBg,
}: ProductCatalogProps) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 32 - 12) / 2;
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const effectiveMode = rentOnly ? 'rent' : mode;
  const categories = [...new Set(products.map((p) => p.category))];
  const filtered = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  return (
    <View>
      {showModeToggle && onModeChange && !rentOnly && (
        <View className="mb-4 flex-row rounded-xl p-1" style={{ backgroundColor: chipBg }}>
          {(['rent', 'buy'] as CatalogMode[]).map((m) => (
            <Pressable
              key={m}
              onPress={() => onModeChange(m)}
              className="flex-1"
              accessibilityRole="button"
              accessibilityState={{ selected: mode === m }}
            >
              <View
                className="items-center rounded-lg py-2.5"
                style={{ backgroundColor: mode === m ? '#FFFFFF' : 'transparent' }}
              >
                <Text
                  variant="label"
                  style={{
                    color: mode === m ? accentColor : APP_COLORS.textMuted,
                    fontWeight: mode === m ? '700' : '500',
                  }}
                >
                  {m === 'rent' ? 'Rent' : 'Buy'}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      )}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        <View className="flex-row gap-2 pr-4">
          <Pressable onPress={() => setActiveCategory(null)}>
            <View
              className="rounded-full px-3.5 py-1.5"
              style={{ backgroundColor: !activeCategory ? accentColor : chipBg }}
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
                  backgroundColor: activeCategory === cat ? accentColor : chipBg,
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
          const isSelected = selectedId === product.id;
          const price =
            effectiveMode === 'rent'
              ? product.rentPricePerDay
              : product.purchasePrice;
          const localImage = getDeviceImage(product.id);

          return (
            <Pressable
              key={product.id}
              onPress={() => onSelect(product.id)}
              accessibilityRole="button"
              accessibilityLabel={`${product.name}, ${formatCurrency(price ?? 0)}`}
              style={{ width: cardWidth }}
            >
              <View
                style={{
                  backgroundColor: APP_COLORS.cardBg,
                  borderRadius: 16,
                  overflow: 'hidden',
                  borderWidth: isSelected ? 2 : 1,
                  borderColor: isSelected ? accentColor : APP_COLORS.border,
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
                </View>

                <View className="p-3">
                  <Text variant="label" numberOfLines={2} style={{ fontWeight: '700', minHeight: 36 }}>
                    {product.name}
                  </Text>
                  <View className="mt-1.5 flex-row items-baseline gap-1">
                    <Text variant="label" style={{ color: accentColor, fontWeight: '800' }}>
                      {formatCurrency(price ?? 0)}
                    </Text>
                    <Text variant="caption" color="muted">
                      {effectiveMode === 'rent' ? '/day' : ''}
                    </Text>
                  </View>
                  {isSelected && (
                    <View
                      className="mt-2 items-center rounded-lg py-1"
                      style={{ backgroundColor: APP_COLORS.accentLight }}
                    >
                      <Text variant="caption" style={{ color: accentColor, fontWeight: '700' }}>
                        ✓ Selected
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
