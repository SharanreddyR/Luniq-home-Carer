export interface VitalSign {
  id: string;
  label: string;
  value: string;
  unit: string;
  status: 'normal' | 'elevated' | 'low';
  icon: string;
  trend?: 'up' | 'down' | 'stable';
}

export interface QuickAction {
  id: string;
  label: string;
  subtitle: string;
  icon: string;
  route: string;
  color: string;
  bgColor: string;
  image?: string;
  isEmergency?: boolean;
}

export interface HealthActivity {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'medication' | 'vitals' | 'visit' | 'exercise' | 'alert';
  icon: string;
}

export interface WearableDevice {
  id: string;
  name: string;
  type: string;
  connected: boolean;
  battery: number;
  lastSync: string;
  icon: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  avatar: string;
  healthStatus: 'stable' | 'attention' | 'critical';
  lastCheckIn: string;
  vitals?: { label: string; value: string }[];
}

export interface AIAssistantInsight {
  id: string;
  message: string;
  suggestion: string;
  confidence: number;
  category: 'wellness' | 'medication' | 'activity' | 'nutrition';
}

export interface DashboardData {
  vitals: VitalSign[];
  quickActions: QuickAction[];
  healthActivities: HealthActivity[];
  wearables: WearableDevice[];
  familyMembers: FamilyMember[];
  aiInsight: AIAssistantInsight;
  notificationCount: number;
}
