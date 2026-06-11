import { View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

import { Screen, Text, SectionHeader, DashboardSkeleton } from '@/components/ui';
import { useAllServices } from '@/hooks/useServiceBooking';
import { SERVICE_ROUTE } from '@/constants/services';
import { formatCurrency } from '@/utils/format';
import type { ServiceConfig } from '@/types/serviceBooking';

function ServiceListCard({ service, onPress }: { service: ServiceConfig; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} className="mb-3 active:opacity-95">
      <LinearGradient
        colors={service.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ borderRadius: 18, padding: 18 }}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-1 pr-4">
            <Text variant="h4" style={{ color: '#FFFFFF' }}>
              {service.name}
            </Text>
            <Text
              variant="caption"
              style={{ color: 'rgba(255,255,255,0.8)', marginTop: 4 }}
              numberOfLines={2}
            >
              {service.description}
            </Text>
            <Text variant="label" style={{ color: '#FFFFFF', marginTop: 8 }}>
              From {formatCurrency(service.basePrice)} · {service.duration}
            </Text>
          </View>
          <Text style={{ color: '#FFFFFF', fontSize: 28 }}>→</Text>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

export default function ServicesIndexScreen() {
  const router = useRouter();
  const { data: services, isLoading } = useAllServices();

  if (isLoading || !services) {
    return (
      <Screen>
        <DashboardSkeleton />
      </Screen>
    );
  }

  return (
    <Screen>
      <SectionHeader
        title="Healthcare Services"
        subtitle="Book professional care at home"
      />
      {services.map((service) => (
        <ServiceListCard
          key={service.id}
          service={service}
          onPress={() => router.push(SERVICE_ROUTE(service.id) as never)}
        />
      ))}
    </Screen>
  );
}
