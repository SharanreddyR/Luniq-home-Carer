export type RecordFolderId =
  | 'prescriptions'
  | 'ecg'
  | 'blood-reports'
  | 'mri'
  | 'ct-scan'
  | 'x-ray'
  | 'discharge-summary'
  | 'insurance-documents';

export type RecordFileType = 'pdf' | 'image' | 'dicom';

export type RecordDateFilter = 'all' | 'week' | 'month' | 'year';

export interface RecordFolder {
  id: RecordFolderId;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  documentCount: number;
  lastUpdated: string;
}

export interface HealthDocument {
  id: string;
  title: string;
  folderId: RecordFolderId;
  fileType: RecordFileType;
  fileSize: string;
  uploadedAt: string;
  uploadedBy: string;
  provider: string;
  tags: string[];
  pages?: number;
  description?: string;
}

export interface HealthRecordsVault {
  patientName: string;
  totalDocuments: number;
  storageUsed: string;
  storageTotal: string;
  folders: RecordFolder[];
  documents: HealthDocument[];
  recentDocumentIds: string[];
}

export interface RecordFilterState {
  search: string;
  folderId: RecordFolderId | null;
  fileType: RecordFileType | null;
  dateFilter: RecordDateFilter;
}
