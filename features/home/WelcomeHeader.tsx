import { View, Pressable, type ImageSourcePropType } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Text, Avatar } from '@/components/ui';
import { AppIcon } from '@/components/icons';
import { APP_NAME } from '@/constants/app';
import { APP_COLORS } from '@/constants/appColors';
import { useTheme } from '@/hooks/useTheme';

function NotificationIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M13.73 21a2 2 0 01-3.46 0"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

interface WelcomeHeaderProps {
  name: string;
  avatarSource?: ImageSourcePropType;
  firstName?: string;
  lastName?: string;
  notificationCount?: number;
  hasInsurance?: boolean;
  onNotificationPress?: () => void;
  onInsurancePress?: () => void;
  onSOSPress?: () => void;
  onProfilePress?: () => void;
}

function HeaderIconButton({
  onPress,
  accessibilityLabel,
  children,
  badge,
}: {
  onPress?: () => void;
  accessibilityLabel: string;
  children: React.ReactNode;
  badge?: React.ReactNode;
}) {
  const { colors, tokens } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      className="relative active:opacity-70"
      hitSlop={8}
      accessibilityLabel={accessibilityLabel}
    >
      <View
        className="h-11 w-11 items-center justify-center rounded-xl"
        style={{
          backgroundColor: colors.card,
          borderWidth: 1,
          borderColor: colors.border,
          ...tokens.shadows.sm,
        }}
      >
        {children}
      </View>
      {badge}
    </Pressable>
  );
}

export function WelcomeHeader({
  name,
  avatarSource,
  firstName = '',
  lastName = '',
  notificationCount = 0,
  hasInsurance = false,
  onNotificationPress,
  onInsurancePress,
  onSOSPress,
  onProfilePress,
}: WelcomeHeaderProps) {
  const { colors } = useTheme();
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <View className="pt-2">
      <Text
        variant="caption"
        style={{
          color: APP_COLORS.accent,
          fontSize: 10,
          lineHeight: 13,
          fontWeight: '600',
          letterSpacing: 0.2,
        }}
      >
        {APP_NAME}
      </Text>

      <View className="mt-1.5 flex-row items-center justify-between">
      <View className="flex-1">
        <Text variant="bodySmall" color="muted">
          {greeting} 👋
        </Text>
        <Text variant="h2" className="mt-0.5">
          {name}
        </Text>
        <Text variant="caption" color="muted" className="mt-1">
          How are you feeling today?
        </Text>
      </View>

      <View className="flex-row items-center gap-2.5">
        {hasInsurance && onInsurancePress && (
          <HeaderIconButton
            onPress={onInsurancePress}
            accessibilityLabel="View insurance details"
          >
            <AppIcon name="insurance" size={22} color={colors.text} />
          </HeaderIconButton>
        )}

        {onSOSPress && (
          <Pressable
            onPress={onSOSPress}
            className="active:opacity-80"
            hitSlop={8}
            accessibilityLabel="Emergency SOS"
          >
            <View
              className="h-11 w-11 items-center justify-center rounded-xl"
              style={{
                backgroundColor: '#FEE2E2',
                borderWidth: 1.5,
                borderColor: '#F87171',
              }}
            >
              <Text
                variant="caption"
                style={{ color: '#DC2626', fontSize: 11, fontWeight: '900', letterSpacing: 0.4 }}
              >
                SOS
              </Text>
            </View>
          </Pressable>
        )}

        <HeaderIconButton
          onPress={onNotificationPress}
          accessibilityLabel={`Notifications, ${notificationCount} unread`}
          badge={
            notificationCount > 0 ? (
              <View
                className="absolute -right-1 -top-1 h-5 min-w-[20px] items-center justify-center rounded-full px-1"
                style={{ backgroundColor: colors.error }}
              >
                <Text
                  variant="caption"
                  style={{ color: '#FFF', fontSize: 11, fontWeight: '700' }}
                >
                  {notificationCount > 9 ? '9+' : notificationCount}
                </Text>
              </View>
            ) : undefined
          }
        >
          <NotificationIcon color={colors.text} />
        </HeaderIconButton>

        <Pressable onPress={onProfilePress} className="active:opacity-80">
          <Avatar
            source={avatarSource}
            firstName={firstName}
            lastName={lastName}
            size="md"
            showBadge
          />
        </Pressable>
      </View>
      </View>
    </View>
  );
}
