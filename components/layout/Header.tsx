import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Text } from '@/components/ui';
import { APP_NAME } from '@/constants/app';

interface HeaderProps {
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
}

export function Header({ title, subtitle, rightElement }: HeaderProps) {
  return (
    <View className="mb-6 flex-row items-center justify-between pt-2">
      <View className="flex-1">
        <Text variant="h2">{title}</Text>
        {subtitle && (
          <Text variant="bodySmall" color="muted" className="mt-1">
            {subtitle}
          </Text>
        )}
      </View>
      {rightElement}
    </View>
  );
}

export function GreetingHeader({
  name,
  rightElement,
}: {
  name: string;
  rightElement?: React.ReactNode;
}) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <View className="mb-6 pt-2">
      <View className="flex-row items-center justify-between">
        <View className="flex-1">
          <Text variant="bodySmall" color="muted">
            {greeting}
          </Text>
          <Text variant="h2" className="mt-0.5">
            {name}
          </Text>
        </View>
        {rightElement}
      </View>

      <LinearGradient
        colors={['#2F80ED', '#56CCF2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ marginTop: 20, borderRadius: 18, padding: 20, overflow: 'hidden' }}
      >
        <Text variant="overline" style={{ color: 'rgba(255,255,255,0.75)' }}>
          {APP_NAME.toUpperCase()}
        </Text>
        <Text variant="h4" style={{ color: '#FFFFFF', marginTop: 6 }}>
          Compassionate care, delivered home
        </Text>
        <Text
          variant="bodySmall"
          style={{ color: 'rgba(255,255,255,0.8)', marginTop: 4 }}
        >
          Your care team is ready for today's visits
        </Text>
      </LinearGradient>
    </View>
  );
}
