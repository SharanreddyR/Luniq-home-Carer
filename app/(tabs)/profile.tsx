import { View, Switch, Pressable } from 'react-native';

import { Screen, Card, Avatar, Text, Badge, Button, LoadingState } from '@/components/ui';
import { ProfileStats } from '@/features/profile/ProfileStats';
import { useUser } from '@/hooks/useUser';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/useAppStore';
import { getUserAvatarSource } from '@/constants/profile';
import { getDisplayName } from '@/utils/format';

export default function ProfileScreen() {
  const { data: user, isLoading: userLoading } = useUser();
  const { data: analytics } = useAnalytics();
  const { colors, isDark, themeMode, setThemeMode } = useTheme();
  const notificationsEnabled = useAppStore((s) => s.notificationsEnabled);
  const setNotificationsEnabled = useAppStore((s) => s.setNotificationsEnabled);

  if (userLoading || !user) {
    return (
      <Screen>
        <LoadingState message="Loading profile..." fullScreen />
      </Screen>
    );
  }

  return (
    <Screen>
      <View className="mb-6 items-center pt-4">
        <Avatar
          source={getUserAvatarSource(user.avatar)}
          firstName={user.firstName}
          lastName={user.lastName}
          size="xl"
        />
        <Text variant="h2" className="mt-4">
          {getDisplayName(user.firstName, user.lastName)}
        </Text>
        <Text variant="bodySmall" color="muted">
          {user.email}
        </Text>
        <Badge label={`Member since ${new Date(user.memberSince).getFullYear()}`} variant="success" />
      </View>

      {analytics && (
        <View className="mb-6">
          <ProfileStats
            totalCareHours={analytics.totalCareHours}
            completedAppointments={analytics.completedAppointments}
            satisfactionScore={analytics.satisfactionScore}
          />
        </View>
      )}

      <Card className="mb-4">
        <Text variant="h4" className="mb-3">
          Health Profile
        </Text>
        <InfoRow label="Blood Type" value={user.healthProfile.bloodType} />
        <InfoRow
          label="Mobility"
          value={user.healthProfile.mobilityLevel}
        />
        <InfoRow
          label="Conditions"
          value={user.healthProfile.conditions.join(', ')}
        />
        <InfoRow
          label="Allergies"
          value={user.healthProfile.allergies.join(', ')}
        />
      </Card>

      <Card className="mb-4">
        <Text variant="h4" className="mb-3">
          Emergency Contact
        </Text>
        <InfoRow label="Name" value={user.emergencyContact.name} />
        <InfoRow label="Relationship" value={user.emergencyContact.relationship} />
        <InfoRow label="Phone" value={user.emergencyContact.phone} />
      </Card>

      <Card className="mb-4">
        <Text variant="h4" className="mb-3">
          Settings
        </Text>
        <View className="flex-row items-center justify-between py-2">
          <Text variant="body">Notifications</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ true: colors.primary, false: colors.border }}
          />
        </View>
        <View className="flex-row items-center justify-between py-2">
          <Text variant="body">Dark Mode</Text>
          <Switch
            value={isDark}
            onValueChange={(val) => setThemeMode(val ? 'dark' : 'light')}
            trackColor={{ true: colors.primary, false: colors.border }}
          />
        </View>
        <Text variant="caption" color="muted" className="mt-1">
          Current theme: {themeMode}
        </Text>
      </Card>

      <Button title="Contact Support" variant="outline" fullWidth />
    </Screen>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  const { colors } = useTheme();

  return (
    <View
      className="flex-row justify-between py-2.5"
      style={{ borderBottomWidth: 1, borderBottomColor: colors.border }}
    >
      <Text variant="bodySmall" color="muted">
        {label}
      </Text>
      <Text variant="bodySmall" className="max-w-[60%] text-right capitalize">
        {value}
      </Text>
    </View>
  );
}
