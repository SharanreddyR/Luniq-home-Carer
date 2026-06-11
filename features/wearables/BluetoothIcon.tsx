import Svg, { Path } from 'react-native-svg';

interface BluetoothIconProps {
  color: string;
  size?: number;
}

export function BluetoothIcon({ color, size = 14 }: BluetoothIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M7 7l10 5-5 2.5L17 17l-10-5 5-2.5L7 7z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
