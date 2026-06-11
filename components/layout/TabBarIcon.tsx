import { AppIcon, type AppIconName } from '@/components/icons';

type IconName = 'home' | 'heart' | 'calendar' | 'chart' | 'person';

interface TabBarIconProps {
  name: IconName;
  color: string | undefined;
  size?: number;
}

const TAB_ICON_MAP: Record<IconName, AppIconName> = {
  home: 'home',
  heart: 'family',
  calendar: 'calendar',
  chart: 'chart',
  person: 'person',
};

export function TabBarIcon({ name, color = '#8B95A0', size = 24 }: TabBarIconProps) {
  return <AppIcon name={TAB_ICON_MAP[name]} size={size} color={color} strokeWidth={2} />;
}
