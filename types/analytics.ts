export interface HealthMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
  icon: string;
}

export interface ChartDataPoint {
  x: string | number;
  y: number;
  label?: string;
}

export interface AnalyticsData {
  healthMetrics: HealthMetric[];
  weeklyActivity: ChartDataPoint[];
  monthlyCareHours: ChartDataPoint[];
  serviceDistribution: ChartDataPoint[];
  satisfactionScore: number;
  totalCareHours: number;
  completedAppointments: number;
}
