import { ActivityTimeline } from '@/components/timeline/ActivityTimeline';
import type { HealthActivity } from '@/types/dashboard';

const typeColors: Record<HealthActivity['type'], string> = {
  medication: '#2F80ED',
  vitals: '#EB5757',
  visit: '#27AE60',
  exercise: '#F59E0B',
  alert: '#06B6D4',
};

interface HealthActivityTimelineProps {
  activities: HealthActivity[];
}

export function HealthActivityTimeline({ activities }: HealthActivityTimelineProps) {
  return <ActivityTimeline items={activities} typeColors={typeColors} />;
}
