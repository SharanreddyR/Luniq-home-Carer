import { ScrollView, View, RefreshControl, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/useTheme';

interface ScreenProps {
  children: React.ReactNode;
  scrollable?: boolean;
  padded?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  className?: string;
  style?: ViewStyle;
}

export function Screen({
  children,
  scrollable = true,
  padded = true,
  refreshing = false,
  onRefresh,
  className = '',
  style,
}: ScreenProps) {
  const { colors } = useTheme();
  const bgColor = style?.backgroundColor ?? colors.background;

  const content = scrollable ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerClassName={`grow ${padded ? 'px-4 pb-10' : ''} ${className}`}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        ) : undefined
      }
    >
      {children}
    </ScrollView>
  ) : (
    <View className={`flex-1 ${padded ? 'px-4' : ''} ${className}`}>
      {children}
    </View>
  );

  return (
    <SafeAreaView
      className="flex-1"
      style={[{ backgroundColor: bgColor }, style]}
      edges={['top']}
    >
      {content}
    </SafeAreaView>
  );
}
