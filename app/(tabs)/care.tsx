import { View, ScrollView } from 'react-native';
import { useTypedRouter } from '@/hooks/useTypedRouter';

import { Screen, SectionHeader, SearchInput, ListSkeleton, EmptyState } from '@/components/ui';
import { Header } from '@/components/layout/Header';
import { CaregiverCard } from '@/features/care/CaregiverCard';
import { ServiceCard } from '@/features/care/ServiceCard';
import { useCaregivers, useServices } from '@/hooks/useCaregivers';
import { ROUTES } from '@/constants/routes';
import { useState } from 'react';

export default function CareScreen() {
  const router = useTypedRouter();
  const [search, setSearch] = useState('');
  const { data: caregivers, isLoading: loadingCaregivers } = useCaregivers();
  const { data: services, isLoading: loadingServices } = useServices();

  const filteredCaregivers = caregivers?.filter(
    (c) =>
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      c.specialties.some((s) => s.toLowerCase().includes(search.toLowerCase())),
  );

  if (loadingCaregivers || loadingServices) {
    return (
      <Screen>
        <Header title="Care Services" subtitle="Find the right care for your needs" />
        <ListSkeleton count={4} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Header title="Care Services" subtitle="Find the right care for your needs" />

      <SearchInput
        placeholder="Search caregivers or specialties..."
        value={search}
        onChangeText={setSearch}
        onClear={() => setSearch('')}
        className="mb-6"
      />

      <SectionHeader title="Popular Services" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-8"
        contentContainerClassName="gap-3 pr-4"
      >
        {services?.map((service) => (
          <View key={service.id} style={{ width: 180 }}>
            <ServiceCard service={service} />
          </View>
        ))}
      </ScrollView>

      <SectionHeader
        title="Our Caregivers"
        subtitle={`${filteredCaregivers?.length ?? 0} professionals available`}
      />
      {filteredCaregivers?.length === 0 ? (
        <EmptyState
          variant="search"
          title="No caregivers found"
          description="Try a different search term or specialty"
          actionLabel="Clear Search"
          onAction={() => setSearch('')}
        />
      ) : (
        <View className="gap-3">
          {filteredCaregivers?.map((caregiver) => (
            <CaregiverCard
              key={caregiver.id}
              caregiver={caregiver}
              onPress={() => router.push(ROUTES.CAREGIVER_DETAIL(caregiver.id))}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}
