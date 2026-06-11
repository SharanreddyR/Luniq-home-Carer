import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import type { ThemeMode } from '@/theme/ThemeProvider';

interface AppState {
  themeMode: ThemeMode;
  hasOnboarded: boolean;
  notificationsEnabled: boolean;
  selectedCaregiverId: string | null;
  setThemeMode: (mode: ThemeMode) => void;
  setHasOnboarded: (value: boolean) => void;
  setNotificationsEnabled: (value: boolean) => void;
  setSelectedCaregiverId: (id: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      themeMode: 'system',
      hasOnboarded: true,
      notificationsEnabled: true,
      selectedCaregiverId: null,
      setThemeMode: (mode) => set({ themeMode: mode }),
      setHasOnboarded: (value) => set({ hasOnboarded: value }),
      setNotificationsEnabled: (value) => set({ notificationsEnabled: value }),
      setSelectedCaregiverId: (id) => set({ selectedCaregiverId: id }),
    }),
    {
      name: 'luniq-homecare-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        themeMode: state.themeMode,
        hasOnboarded: state.hasOnboarded,
        notificationsEnabled: state.notificationsEnabled,
      }),
    },
  ),
);
