import type { RecordFolderId, RecordDateFilter, RecordFileType } from '@/types/healthRecords';

/** Google Drive–inspired healthcare palette */
export const VAULT_COLORS = {
  background: '#F8F9FA',
  surface: '#FFFFFF',
  searchBg: '#F1F3F4',
  border: '#DADCE0',
  text: '#202124',
  textSecondary: '#5F6368',
  textMuted: '#80868B',
  primary: '#1A73E8',
  primaryLight: '#E8F0FE',
  accent: '#34A853',
  upload: '#1A73E8',
  share: '#5F6368',
} as const;

export const FOLDER_DEFINITIONS: {
  id: RecordFolderId;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
}[] = [
  { id: 'prescriptions', name: 'Prescriptions', icon: '💊', color: '#1A73E8', bgColor: '#E8F0FE' },
  { id: 'ecg', name: 'ECG', icon: '📈', color: '#E37400', bgColor: '#FEF7E0' },
  { id: 'blood-reports', name: 'Blood Reports', icon: '🩸', color: '#D93025', bgColor: '#FCE8E6' },
  { id: 'mri', name: 'MRI', icon: '🧲', color: '#9334E6', bgColor: '#F3E8FD' },
  { id: 'ct-scan', name: 'CT Scan', icon: '🔬', color: '#188038', bgColor: '#E6F4EA' },
  { id: 'x-ray', name: 'X-Ray', icon: '🦴', color: '#5F6368', bgColor: '#F1F3F4' },
  { id: 'discharge-summary', name: 'Discharge Summary', icon: '📋', color: '#1967D2', bgColor: '#E8F0FE' },
  { id: 'insurance-documents', name: 'Insurance Documents', icon: '🛡️', color: '#0D652D', bgColor: '#CEEAD6' },
];

export const DATE_FILTER_OPTIONS: { id: RecordDateFilter; label: string }[] = [
  { id: 'all', label: 'All Time' },
  { id: 'week', label: 'This Week' },
  { id: 'month', label: 'This Month' },
  { id: 'year', label: 'This Year' },
];

export const FILE_TYPE_OPTIONS: { id: RecordFileType; label: string }[] = [
  { id: 'pdf', label: 'PDF' },
  { id: 'image', label: 'Images' },
  { id: 'dicom', label: 'DICOM' },
];

export const HEALTH_RECORDS_ROUTES = {
  VAULT: '/health-records',
  FOLDER: (id: string) => `/health-records/folder/${id}` as const,
  DOCUMENT: (id: string) => `/health-records/document/${id}` as const,
} as const;
