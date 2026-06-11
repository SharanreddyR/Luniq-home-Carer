import { View, Pressable, Linking, Alert } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Text, Avatar } from '@/components/ui';
import { EMERGENCY_COLORS, MIN_SOS_TOUCH_TARGET } from '@/constants/emergency';
import type { EmergencyContactEntry } from '@/types/emergency';

function PhoneIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

interface EmergencyContactCardProps {
  contact: EmergencyContactEntry;
}

export function EmergencyContactCard({ contact }: EmergencyContactCardProps) {
  const handleCall = () => {
    Alert.alert(
      `Call ${contact.name}?`,
      contact.phone,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call Now',
          style: 'destructive',
          onPress: () => Linking.openURL(`tel:${contact.phone.replace(/\D/g, '')}`),
        },
      ],
    );
  };

  const [firstName, ...rest] = contact.name.split(' ');

  return (
    <View
      className="mb-3 rounded-2xl p-5"
      style={{
        backgroundColor: EMERGENCY_COLORS.card,
        borderWidth: contact.isPrimary ? 2 : 1,
        borderColor: contact.isPrimary
          ? EMERGENCY_COLORS.primary
          : EMERGENCY_COLORS.primaryLight,
      }}
    >
      <View className="flex-row items-center">
        <Avatar
          uri={contact.avatar}
          firstName={firstName}
          lastName={rest.join(' ')}
          size="lg"
        />
        <View className="ml-4 flex-1">
          <View className="flex-row items-center gap-2">
            <Text variant="h4">{contact.name}</Text>
            {contact.isPrimary && (
              <View
                className="rounded-chip px-2 py-0.5"
                style={{ backgroundColor: EMERGENCY_COLORS.primaryLight }}
              >
                <Text
                  variant="caption"
                  style={{ color: EMERGENCY_COLORS.primary, fontWeight: '700' }}
                >
                  Primary
                </Text>
              </View>
            )}
          </View>
          <Text variant="bodySmall" color="muted">
            {contact.relationship}
          </Text>
          <Text
            variant="body"
            style={{ color: EMERGENCY_COLORS.primary, marginTop: 4, fontWeight: '600' }}
          >
            {contact.phone}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={handleCall}
        className="mt-4 flex-row items-center justify-center rounded-xl active:opacity-90"
        style={{
          backgroundColor: EMERGENCY_COLORS.primary,
          minHeight: MIN_SOS_TOUCH_TARGET,
        }}
        accessibilityRole="button"
        accessibilityLabel={`Call ${contact.name}`}
      >
        <PhoneIcon color="#FFFFFF" />
        <Text
          variant="button"
          style={{ color: '#FFFFFF', marginLeft: 10, fontWeight: '700' }}
        >
          Call Now
        </Text>
      </Pressable>
    </View>
  );
}
