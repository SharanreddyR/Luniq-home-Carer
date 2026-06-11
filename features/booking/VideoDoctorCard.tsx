import { View } from 'react-native';

import { Card, Avatar, Text, Badge } from '@/components/ui';
import { AppIcon } from '@/components/icons';
import { AvailabilityBadge } from './AvailabilityBadge';
import { APP_COLORS } from '@/constants/appColors';
import { formatCurrency, formatRating } from '@/utils/format';
import type { ServiceProvider } from '@/types/serviceBooking';

interface VideoDoctorCardProps {
  doctor: ServiceProvider;
  selected?: boolean;
  onPress?: () => void;
}

export function VideoDoctorCard({
  doctor,
  selected = false,
  onPress,
}: VideoDoctorCardProps) {
  const [firstName, ...rest] = doctor.name.split(' ');

  return (
    <Card
      onPress={onPress}
      variant={selected ? 'filled' : 'elevated'}
      padding="sm"
      className={selected ? 'border-2' : ''}
      style={selected ? { borderColor: APP_COLORS.accent, backgroundColor: '#FFFFFF' } : undefined}
    >
      <View className="flex-row gap-3">
        <Avatar
          uri={doctor.avatar}
          firstName={firstName}
          lastName={rest.join(' ')}
          size="lg"
          showBadge={doctor.isVerified}
        />
        <View className="flex-1">
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-2">
              <Text variant="label" style={{ fontWeight: '700' }}>
                {doctor.name}
              </Text>
              <Text variant="caption" color="muted">
                {doctor.title}
              </Text>
            </View>
            <AvailabilityBadge
              status={doctor.availability}
              nextSlot={doctor.nextSlot}
              size="sm"
            />
          </View>

          <View className="mt-2 flex-row flex-wrap items-center gap-2">
            {doctor.isVerified && (
              <Badge label="Verified Doctor" variant="success" size="sm" />
            )}
            <View className="flex-row items-center gap-1">
              <AppIcon name="video" size={14} color={APP_COLORS.accent} />
              <Text variant="caption" style={{ color: APP_COLORS.accent, fontWeight: '600' }}>
                Video Consult
              </Text>
            </View>
          </View>

          <View className="mt-2 flex-row items-center gap-3">
            <Text variant="caption" style={{ color: '#F59E0B', fontWeight: '600' }}>
              ★ {formatRating(doctor.rating)} ({doctor.reviewCount})
            </Text>
            <Text variant="caption" color="muted">
              {doctor.experience} yrs exp
            </Text>
          </View>

          <View className="mt-2 flex-row flex-wrap gap-1.5">
            {doctor.specialties.slice(0, 2).map((s) => (
              <Badge key={s} label={s} variant="info" size="sm" />
            ))}
          </View>

          <View className="mt-2.5 flex-row items-center justify-between">
            <Text variant="label" style={{ color: APP_COLORS.accent, fontWeight: '700' }}>
              {formatCurrency(doctor.hourlyRate)}
              <Text variant="caption" color="muted"> /consult</Text>
            </Text>
            <Text variant="caption" color="muted">
              {doctor.languages.join(' · ')}
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );
}
