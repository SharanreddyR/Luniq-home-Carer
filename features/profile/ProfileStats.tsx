import { View } from 'react-native';

import { StatCard } from '@/components/ui';

interface ProfileStatsProps {
  totalCareHours: number;
  completedAppointments: number;
  satisfactionScore: number;
}

export function ProfileStats({
  totalCareHours,
  completedAppointments,
  satisfactionScore,
}: ProfileStatsProps) {
  return (
    <View className="flex-row flex-wrap gap-3">
      <StatCard label="Care Hours" value={totalCareHours} unit="hrs" trend="up" changePercent={12} />
      <StatCard
        label="Visits Done"
        value={completedAppointments}
        trend="stable"
        changePercent={0}
      />
      <StatCard
        label="Satisfaction"
        value={satisfactionScore}
        unit="/5"
        trend="up"
        changePercent={4}
      />
    </View>
  );
}
