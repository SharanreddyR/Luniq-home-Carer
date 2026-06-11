import { mockApi } from './api/mockApi';

export const userService = {
  getProfile: () => mockApi.getUser(),
};
