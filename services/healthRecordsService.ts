import healthRecordsData from '@/mock-data/health-records.json';
import { mockRequest } from './api/client';
import type {
  HealthDocument,
  HealthRecordsVault,
  RecordFilterState,
} from '@/types/healthRecords';
import type { ApiResponse } from '@/types';

function matchesDateFilter(uploadedAt: string, dateFilter: RecordFilterState['dateFilter']): boolean {
  if (dateFilter === 'all') return true;
  const uploaded = new Date(uploadedAt);
  const now = new Date();
  const diffMs = now.getTime() - uploaded.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  if (dateFilter === 'week') return diffDays <= 7;
  if (dateFilter === 'month') return diffDays <= 30;
  if (dateFilter === 'year') return diffDays <= 365;
  return true;
}

export function filterDocuments(
  documents: HealthDocument[],
  filters: RecordFilterState,
): HealthDocument[] {
  const query = filters.search.trim().toLowerCase();

  return documents.filter((doc) => {
    if (filters.folderId && doc.folderId !== filters.folderId) return false;
    if (filters.fileType && doc.fileType !== filters.fileType) return false;
    if (!matchesDateFilter(doc.uploadedAt, filters.dateFilter)) return false;
    if (!query) return true;

    return (
      doc.title.toLowerCase().includes(query) ||
      doc.provider.toLowerCase().includes(query) ||
      doc.uploadedBy.toLowerCase().includes(query) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  });
}

export const healthRecordsService = {
  getVault: async (): Promise<ApiResponse<HealthRecordsVault>> => {
    const data = await mockRequest(healthRecordsData as HealthRecordsVault);
    return { data, success: true };
  },

  getDocument: async (id: string): Promise<ApiResponse<HealthDocument | null>> => {
    const vault = healthRecordsData as HealthRecordsVault;
    const doc = vault.documents.find((d) => d.id === id) ?? null;
    const data = await mockRequest(doc);
    return { data, success: true };
  },
};
