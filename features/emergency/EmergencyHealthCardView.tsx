import { View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Text, Avatar } from '@/components/ui';
import { EMERGENCY_COLORS } from '@/constants/emergency';
import type { EmergencyHealthCard } from '@/types/emergency';

interface EmergencyHealthCardViewProps {
  data: EmergencyHealthCard;
  compact?: boolean;
  onViewContacts?: () => void;
}

function InfoBlock({
  label,
  value,
  alert,
}: {
  label: string;
  value: string;
  alert?: boolean;
}) {
  return (
    <View
      className="mb-3 rounded-xl p-4"
      style={{
        backgroundColor: alert ? EMERGENCY_COLORS.primaryLight : '#F9FAFB',
        borderWidth: alert ? 1 : 0,
        borderColor: EMERGENCY_COLORS.primary,
      }}
    >
      <Text
        variant="overline"
        style={{
          color: alert ? EMERGENCY_COLORS.primary : EMERGENCY_COLORS.textMuted,
          fontSize: 11,
        }}
      >
        {label}
      </Text>
      <Text
        variant={alert ? 'h3' : 'body'}
        style={{
          color: alert ? EMERGENCY_COLORS.primaryDark : EMERGENCY_COLORS.text,
          marginTop: 4,
          fontWeight: alert ? '800' : '600',
        }}
      >
        {value}
      </Text>
    </View>
  );
}

function TagList({ items, alert }: { items: string[]; alert?: boolean }) {
  return (
    <View className="mt-2 flex-row flex-wrap gap-2">
      {items.map((item) => (
        <View
          key={item}
          className="rounded-chip px-3 py-1.5"
          style={{
            backgroundColor: alert
              ? EMERGENCY_COLORS.primaryLight
              : '#F3F4F6',
            borderWidth: alert ? 1 : 0,
            borderColor: EMERGENCY_COLORS.primary,
          }}
        >
          <Text
            variant="label"
            style={{
              color: alert ? EMERGENCY_COLORS.primaryDark : EMERGENCY_COLORS.text,
              fontWeight: '600',
            }}
          >
            {item}
          </Text>
        </View>
      ))}
    </View>
  );
}

export function EmergencyHealthCardView({
  data,
  compact = false,
  onViewContacts,
}: EmergencyHealthCardViewProps) {
  const primaryContact = data.emergencyContacts.find((c) => c.isPrimary);

  if (compact) {
    return (
      <LinearGradient
        colors={[EMERGENCY_COLORS.primary, EMERGENCY_COLORS.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 18, padding: 20 }}
      >
        <Text variant="overline" style={{ color: 'rgba(255,255,255,0.7)' }}>
          EMERGENCY HEALTH CARD
        </Text>
        <View className="mt-4 flex-row items-center justify-between">
          <View>
            <Text variant="caption" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Blood Group
            </Text>
            <Text variant="h1" style={{ color: '#FFFFFF', fontWeight: '800' }}>
              {data.bloodGroup}
            </Text>
          </View>
          <View className="items-end">
            <Text variant="caption" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Allergies
            </Text>
            <Text variant="h4" style={{ color: '#FFFFFF' }}>
              {data.allergies.length} listed
            </Text>
          </View>
        </View>
        {primaryContact && (
          <Pressable
            onPress={onViewContacts}
            className="mt-4 flex-row items-center rounded-xl p-3 active:opacity-80"
            style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
          >
            <Avatar
              uri={primaryContact.avatar}
              firstName={primaryContact.name.split(' ')[0]}
              lastName={primaryContact.name.split(' ')[1] ?? ''}
              size="sm"
            />
            <View className="ml-3 flex-1">
              <Text variant="label" style={{ color: '#FFFFFF' }}>
                {primaryContact.name} · {primaryContact.relationship}
              </Text>
              <Text variant="caption" style={{ color: 'rgba(255,255,255,0.75)' }}>
                {primaryContact.phone}
              </Text>
            </View>
            <Text style={{ color: '#FFFFFF', fontSize: 18 }}>→</Text>
          </Pressable>
        )}
      </LinearGradient>
    );
  }

  return (
    <View>
      <InfoBlock label="BLOOD GROUP" value={data.bloodGroup} alert />

      <View className="mb-3 rounded-xl p-4" style={{ backgroundColor: '#F9FAFB' }}>
        <Text variant="overline" style={{ color: EMERGENCY_COLORS.textMuted, fontSize: 11 }}>
          ALLERGIES
        </Text>
        <TagList items={data.allergies} alert />
      </View>

      <View className="mb-3 rounded-xl p-4" style={{ backgroundColor: '#F9FAFB' }}>
        <Text variant="overline" style={{ color: EMERGENCY_COLORS.textMuted, fontSize: 11 }}>
          MEDICAL CONDITIONS
        </Text>
        <TagList items={data.conditions} />
      </View>

      <View className="mb-3 rounded-xl p-4" style={{ backgroundColor: '#F9FAFB' }}>
        <Text variant="overline" style={{ color: EMERGENCY_COLORS.textMuted, fontSize: 11 }}>
          CURRENT MEDICATIONS
        </Text>
        <TagList items={data.medications} />
      </View>

      {data.mobilityNotes && (
        <InfoBlock label="MOBILITY NOTES" value={data.mobilityNotes} />
      )}

      <View
        className="mb-3 rounded-xl p-4"
        style={{
          backgroundColor: EMERGENCY_COLORS.primaryLight,
          borderWidth: 1,
          borderColor: EMERGENCY_COLORS.primary,
        }}
      >
        <Text variant="overline" style={{ color: EMERGENCY_COLORS.primary, fontSize: 11 }}>
          INSURANCE
        </Text>
        <Text variant="h4" style={{ color: EMERGENCY_COLORS.text, marginTop: 6 }}>
          {data.insurance.provider}
        </Text>
        <Text variant="bodySmall" color="muted" className="mt-1">
          Policy: {data.insurance.policyNumber}
        </Text>
        <Text variant="bodySmall" color="muted">
          Group: {data.insurance.groupNumber} · Valid until{' '}
          {new Date(data.insurance.validUntil).toLocaleDateString()}
        </Text>
      </View>
    </View>
  );
}
