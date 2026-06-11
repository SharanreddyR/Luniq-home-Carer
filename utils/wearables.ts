export const BLUETOOTH_DEVICE_IDS = ['dev-001', 'dev-002', 'dev-003', 'dev-005'] as const;

import type {
  ConnectionStatus,
  PairableDevice,
  SignalStrength,
  WearableDeviceDetail,
} from '@/types/wearables';

export function resolveDeviceConnection(
  device: WearableDeviceDetail,
  pairedDeviceIds: string[],
  bluetoothEnabled: boolean,
): WearableDeviceDetail {
  const isPaired = pairedDeviceIds.includes(device.id);
  const usesBluetooth = device.pairingMethod === 'bluetooth';

  if (usesBluetooth && !bluetoothEnabled) {
    return {
      ...device,
      status: 'disconnected',
      signal: 'none',
      battery: 0,
    };
  }

  if (!isPaired) {
    return {
      ...device,
      status: 'disconnected',
      signal: 'none',
      battery: 0,
    };
  }

  if (device.status === 'disconnected') {
    return {
      ...device,
      status: 'connected',
      signal: device.signal === 'none' ? 'good' : device.signal,
      battery: device.battery || 85,
      lastSync: new Date().toISOString(),
    };
  }

  return device;
}

export function applyWearableConnectionState(
  devices: WearableDeviceDetail[],
  pairedDeviceIds: string[],
  bluetoothEnabled: boolean,
): WearableDeviceDetail[] {
  return devices.map((device) =>
    resolveDeviceConnection(device, pairedDeviceIds, bluetoothEnabled),
  );
}

export function filterAvailablePairableDevices(
  devices: PairableDevice[],
  pairedDeviceIds: string[],
): PairableDevice[] {
  return devices.filter((device) => {
    const linkedId = device.deviceRefId;
    if (!linkedId) return device.isAvailable;
    return device.isAvailable && !pairedDeviceIds.includes(linkedId);
  });
}

export function getBluetoothStatusLabel(
  device: WearableDeviceDetail,
  isPaired: boolean,
  bluetoothEnabled: boolean,
): string {
  if (device.pairingMethod !== 'bluetooth') {
    return device.pairingMethod === 'wifi' ? 'Wi-Fi Connected' : 'Connected';
  }

  if (!bluetoothEnabled) return 'Bluetooth Off';
  if (!isPaired) return 'Not Paired';
  if (device.status === 'connected' || device.status === 'low_battery') {
    return 'Bluetooth Connected';
  }
  return 'Bluetooth Disconnected';
}

export function getSignalForStatus(status: ConnectionStatus): SignalStrength {
  if (status === 'connected' || status === 'low_battery') return 'good';
  if (status === 'pairing') return 'fair';
  return 'none';
}
