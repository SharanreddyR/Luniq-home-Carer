import { View, Modal, Pressable, ScrollView, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { Text, Button, Badge } from '@/components/ui';
import { AppIcon } from '@/components/icons';
import { APP_COLORS } from '@/constants/appColors';
import { formatINR } from '@/utils/format';
import type { UserInsurance } from '@/types/insurance';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface InsuranceDetailsModalProps {
  visible: boolean;
  insurance: UserInsurance | null;
  onClose: () => void;
}

function CloseIcon({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 6L6 18M6 6l12 12"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="w-[48%]">
      <Text variant="caption" color="muted">
        {label}
      </Text>
      <Text variant="label" className="mt-1" numberOfLines={2} style={{ fontWeight: '600' }}>
        {value}
      </Text>
    </View>
  );
}

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View
      className="mb-4 rounded-2xl p-4"
      style={{
        backgroundColor: APP_COLORS.screenBg,
        borderWidth: 1,
        borderColor: APP_COLORS.border,
      }}
    >
      <Text variant="overline" style={{ color: APP_COLORS.accent, marginBottom: 12 }}>
        {title}
      </Text>
      {children}
    </View>
  );
}

export function InsuranceDetailsModal({
  visible,
  insurance,
  onClose,
}: InsuranceDetailsModalProps) {
  const insets = useSafeAreaInsets();

  if (!insurance) return null;

  const statusVariant =
    insurance.status === 'active'
      ? 'success'
      : insurance.status === 'expired'
        ? 'danger'
        : 'warning';

  const validUntil = new Date(insurance.validUntil).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const validFrom = new Date(insurance.validFrom).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)' }}>
        <Pressable className="absolute inset-0" onPress={onClose} accessibilityLabel="Close insurance details" />

        <View
          style={{
            width: '100%',
            maxHeight: SCREEN_HEIGHT * 0.92,
            backgroundColor: APP_COLORS.cardBg,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingBottom: Math.max(insets.bottom, 16),
          }}
        >
          <View className="items-center pt-3">
            <View
              className="h-1 w-10 rounded-full"
              style={{ backgroundColor: APP_COLORS.border }}
            />
          </View>

          <View className="flex-row items-center justify-between px-5 pb-3 pt-4">
            <View className="flex-1 pr-3">
              <Text variant="h3">Insurance Details</Text>
              <Text variant="caption" color="muted" className="mt-0.5">
                Purchased via {insurance.purchasedVia}
              </Text>
            </View>
            <Pressable
              onPress={onClose}
              className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
              style={{ backgroundColor: APP_COLORS.screenBg }}
              accessibilityLabel="Close"
            >
              <CloseIcon color={APP_COLORS.textMuted} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            style={{ maxHeight: SCREEN_HEIGHT * 0.62 }}
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 8 }}
          >
            <View
              className="mb-4 rounded-2xl p-4"
              style={{
                backgroundColor: APP_COLORS.accentLight,
                borderWidth: 1,
                borderColor: APP_COLORS.border,
              }}
            >
              <View className="flex-row items-start">
                <View
                  className="mr-3 h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: APP_COLORS.cardBg }}
                >
                  <AppIcon name="insurance" size={24} color={APP_COLORS.accent} />
                </View>
                <View className="flex-1">
                  <Text variant="overline" style={{ color: APP_COLORS.accent }}>
                    INSURANCE COMPANY
                  </Text>
                  <Text variant="h4" className="mt-1">
                    {insurance.provider}
                  </Text>
                  <Text variant="bodySmall" color="muted" className="mt-1">
                    {insurance.planName} · {insurance.policyType}
                  </Text>
                </View>
                <Badge
                  label={insurance.status === 'active' ? 'Active' : insurance.status}
                  variant={statusVariant}
                />
              </View>
              <View
                className="mt-4 rounded-xl px-4 py-3"
                style={{ backgroundColor: APP_COLORS.cardBg }}
              >
                <Text variant="caption" color="muted">
                  Sum Insured
                </Text>
                <Text variant="h3" style={{ color: APP_COLORS.accent }}>
                  {formatINR(insurance.sumInsured)}
                </Text>
              </View>
            </View>

            <SectionCard title="POLICY INFORMATION">
              <View className="flex-row flex-wrap justify-between gap-y-4">
                <DetailRow label="Policy Holder" value={insurance.policyHolder} />
                <DetailRow label="Policy Number" value={insurance.policyNumber} />
                <DetailRow label="Member ID" value={insurance.memberId} />
                <DetailRow label="Group Number" value={insurance.groupNumber} />
                <DetailRow label="Valid From" value={validFrom} />
                <DetailRow label="Valid Until" value={validUntil} />
              </View>
            </SectionCard>

            <SectionCard title="COVERAGE">
              <View className="flex-row flex-wrap justify-between gap-y-4">
                <DetailRow label="Co-pay" value={insurance.coPay} />
                <DetailRow label="Network Hospitals" value={insurance.networkHospitals} />
                <DetailRow label="TPA Name" value={insurance.tpaName} />
              </View>
              <View className="mt-4">
                <Text variant="caption" color="muted">
                  Covered Members
                </Text>
                <View className="mt-2 flex-row flex-wrap gap-2">
                  {insurance.coveredMembers.map((member) => (
                    <View
                      key={member}
                      className="rounded-full px-3 py-1.5"
                      style={{ backgroundColor: APP_COLORS.cardBg }}
                    >
                      <Text variant="caption" style={{ fontWeight: '600', color: APP_COLORS.text }}>
                        {member}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </SectionCard>

            <SectionCard title="SUPPORT & CONTACT">
              <View className="flex-row flex-wrap justify-between gap-y-4">
                <DetailRow label="Helpline" value={insurance.helpline} />
                <DetailRow label="Support Email" value={insurance.email} />
                <DetailRow label="Website" value={insurance.website} />
              </View>
            </SectionCard>
          </ScrollView>

          <View className="px-5 pt-3">
            <Button title="Close" variant="outline" fullWidth onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
}
