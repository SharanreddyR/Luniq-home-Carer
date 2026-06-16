import { View, Modal, Pressable, ScrollView, Linking, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { Text } from '@/components/ui';
import { Avatar } from '@/components/ui';
import { EMERGENCY_COLORS } from '@/constants/emergency';
import { NATIONAL_HELPLINES } from '@/constants/emergencyHelplines';
import { useEmergencyHealthCard } from '@/hooks/useEmergency';
import type { EmergencyContactEntry } from '@/types/emergency';

interface SOSQuickModalProps {
  visible: boolean;
  onClose: () => void;
}

function CloseIcon({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M18 6L6 18M6 6l12 12" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

function PhoneIcon({ color }: { color: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path
        d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function handleDial(name: string, phone: string) {
  Alert.alert(`Call ${name}?`, phone, [
    { text: 'Cancel', style: 'cancel' },
    {
      text: 'Dial',
      style: 'destructive',
      onPress: () => Linking.openURL(`tel:${phone.replace(/[^\d+]/g, '')}`),
    },
  ]);
}

function HelplineRow({
  name,
  number,
  description,
}: {
  name: string;
  number: string;
  description: string;
}) {
  return (
    <Pressable
      onPress={() => handleDial(name, number)}
      className="mb-2 flex-row items-center rounded-xl px-3 py-3 active:opacity-80"
      style={{
        backgroundColor: EMERGENCY_COLORS.card,
        borderWidth: 1,
        borderColor: EMERGENCY_COLORS.primaryLight,
      }}
    >
      <View
        className="mr-3 min-w-[44px] items-center justify-center rounded-full px-2 py-2"
        style={{ backgroundColor: EMERGENCY_COLORS.primaryLight }}
      >
        <Text
          variant="caption"
          style={{ color: EMERGENCY_COLORS.primary, fontWeight: '800', fontSize: 12 }}
        >
          {number}
        </Text>
      </View>
      <View className="flex-1">
        <Text variant="label" style={{ fontWeight: '700' }}>
          {name}
        </Text>
        <Text variant="caption" color="muted">
          {description}
        </Text>
      </View>
      <PhoneIcon color={EMERGENCY_COLORS.primary} />
    </Pressable>
  );
}

function ContactRow({ contact }: { contact: EmergencyContactEntry }) {
  const [firstName, ...rest] = contact.name.split(' ');

  return (
    <Pressable
      onPress={() => handleDial(contact.name, contact.phone)}
      className="mb-2 flex-row items-center rounded-xl px-3 py-3 active:opacity-80"
      style={{
        backgroundColor: EMERGENCY_COLORS.card,
        borderWidth: 1,
        borderColor: contact.isPrimary ? EMERGENCY_COLORS.primary : EMERGENCY_COLORS.primaryLight,
      }}
    >
      <Avatar
        uri={contact.avatar}
        firstName={firstName}
        lastName={rest.join(' ')}
        size="sm"
      />
      <View className="ml-3 flex-1">
        <Text variant="label" style={{ fontWeight: '700' }}>
          {contact.name}
        </Text>
        <Text variant="caption" color="muted">
          {contact.relationship} · {contact.phone}
        </Text>
      </View>
      <PhoneIcon color={EMERGENCY_COLORS.primary} />
    </Pressable>
  );
}

export function SOSQuickModal({ visible, onClose }: SOSQuickModalProps) {
  const insets = useSafeAreaInsets();
  const { data: healthCard } = useEmergencyHealthCard();

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.45)' }} onPress={onClose}>
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="rounded-t-3xl"
          style={{
            backgroundColor: '#FFFFFF',
            paddingBottom: insets.bottom + 16,
            maxHeight: '82%',
          }}
        >
          <View className="flex-row items-center justify-between border-b border-gray-100 px-5 py-4">
            <View>
              <Text variant="h4" style={{ color: EMERGENCY_COLORS.primary, fontWeight: '800' }}>
                Emergency SOS
              </Text>
              <Text variant="caption" color="muted" className="mt-0.5">
                Tap a number to open dial pad
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={12} accessibilityLabel="Close">
              <CloseIcon color="#64748B" />
            </Pressable>
          </View>

          <ScrollView className="px-5 pt-4" showsVerticalScrollIndicator={false}>
            <Text variant="overline" style={{ color: EMERGENCY_COLORS.primary, marginBottom: 10 }}>
              NATIONAL HELPLINES
            </Text>
            {NATIONAL_HELPLINES.map((line) => (
              <HelplineRow
                key={line.id}
                name={line.name}
                number={line.number}
                description={line.description}
              />
            ))}

            {healthCard?.emergencyContacts && healthCard.emergencyContacts.length > 0 && (
              <>
                <Text
                  variant="overline"
                  style={{ color: EMERGENCY_COLORS.primary, marginTop: 16, marginBottom: 10 }}
                >
                  EMERGENCY CONTACTS
                </Text>
                {healthCard.emergencyContacts.map((contact) => (
                  <ContactRow key={contact.id} contact={contact} />
                ))}
              </>
            )}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
