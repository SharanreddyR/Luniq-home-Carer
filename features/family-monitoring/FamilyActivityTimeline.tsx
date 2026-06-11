import { ActivityTimeline } from '@/components/timeline/ActivityTimeline';
import type { FamilyActivity } from '@/types/familyMonitoring';

const typeColors: Record<FamilyActivity['type'], string> = {
  vitals: '#FF2D55',
  medication: '#5856D6',
  visit: '#2F80ED',
  alert: '#FF9500',
  activity: '#34C759',
};

interface FamilyActivityTimelineProps {
  activities: FamilyActivity[];
}

export function FamilyActivityTimeline({ activities }: FamilyActivityTimelineProps) {
  return <ActivityTimeline items={activities} typeColors={typeColors} />;
}
