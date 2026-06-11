import { create } from 'zustand';

/** Maps pairable scan IDs to persisted device IDs in wearables.json */
export const PAIRABLE_TO_DEVICE: Record<string, string> = {
  'pair-001': 'dev-001',
  'pair-002': 'dev-002',
  'pair-003': 'dev-003',
  'pair-004': 'dev-004',
  'pair-005': 'dev-005',
};

const DEFAULT_PAIRED_DEVICES = ['dev-001', 'dev-002', 'dev-004', 'dev-005'];

interface WearableState {
  bluetoothEnabled: boolean;
  pairedDeviceIds: string[];
  setBluetoothEnabled: (enabled: boolean) => void;
  pairDevice: (pairableOrDeviceId: string) => void;
  isDevicePaired: (deviceId: string) => boolean;
}

export const useWearableStore = create<WearableState>((set, get) => ({
  bluetoothEnabled: true,
  pairedDeviceIds: DEFAULT_PAIRED_DEVICES,

  setBluetoothEnabled: (enabled) => set({ bluetoothEnabled: enabled }),

  pairDevice: (pairableOrDeviceId) => {
    const deviceId =
      PAIRABLE_TO_DEVICE[pairableOrDeviceId] ?? pairableOrDeviceId;

    set((state) => ({
      pairedDeviceIds: state.pairedDeviceIds.includes(deviceId)
        ? state.pairedDeviceIds
        : [...state.pairedDeviceIds, deviceId],
    }));
  },

  isDevicePaired: (deviceId) => get().pairedDeviceIds.includes(deviceId),
}));
