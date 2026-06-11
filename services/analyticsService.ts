import { mockApi } from './api/mockApi';

export const analyticsService = {
  getAnalytics: () => mockApi.getAnalytics(),
};
