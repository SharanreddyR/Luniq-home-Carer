import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';

export type AppIconName =
  | 'nurse'
  | 'doctor'
  | 'video'
  | 'physio'
  | 'lab'
  | 'caretaker'
  | 'equipment'
  | 'equipment-buy'
  | 'medicine'
  | 'records'
  | 'sos'
  | 'ambulance'
  | 'wearables'
  | 'ai'
  | 'family'
  | 'pharmacy'
  | 'bp-monitor'
  | 'glucometer'
  | 'oxygen'
  | 'wheelchair'
  | 'hospital-bed'
  | 'nebulizer'
  | 'ecg'
  | 'home'
  | 'calendar'
  | 'chart'
  | 'person'
  | 'insurance';

interface AppIconProps {
  name: AppIconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function AppIcon({
  name,
  size = 24,
  color = '#1F2937',
  strokeWidth = 1.8,
}: AppIconProps) {
  const s = size;
  const sw = strokeWidth;

  switch (name) {
    case 'nurse':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M12 2v4M8 6h8" stroke={color} strokeWidth={sw} strokeLinecap="round" />
          <Rect x={6} y={8} width={12} height={14} rx={2} stroke={color} strokeWidth={sw} />
          <Path d="M12 12v4" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'doctor':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={8} r={4} stroke={color} strokeWidth={sw} />
          <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={color} strokeWidth={sw} />
          <Path d="M12 11v3M10.5 12.5h3" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'video':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={2} y={6} width={14} height={12} rx={2} stroke={color} strokeWidth={sw} />
          <Path d="M16 10l6-3v10l-6-3" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'physio':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={5} r={2} stroke={color} strokeWidth={sw} />
          <Path d="M12 7v5M8 20l4-8 4 8" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'lab':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M9 3h6v4l4 10H5L9 7V3z" stroke={color} strokeWidth={sw} strokeLinejoin="round" />
        </Svg>
      );
    case 'caretaker':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={9} cy={7} r={3} stroke={color} strokeWidth={sw} />
          <Path d="M3 19c0-3 2.7-5.5 6-5.5" stroke={color} strokeWidth={sw} />
          <Path d="M16 11h5M18.5 8.5v5" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'equipment':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={3} y={8} width={18} height={12} rx={2} stroke={color} strokeWidth={sw} />
          <Line x1={12} y1={8} x2={12} y2={4} stroke={color} strokeWidth={sw} />
          <Circle cx={12} cy={3} r={1} fill={color} />
        </Svg>
      );
    case 'equipment-buy':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={3} y={7} width={18} height={13} rx={2} stroke={color} strokeWidth={sw} />
          <Path d="M8 11h8M12 8v6" stroke={color} strokeWidth={sw} strokeLinecap="round" />
          <Path d="M3 7l2-4h14l2 4" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'medicine':
    case 'pharmacy':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M8 2v4M16 2v4" stroke={color} strokeWidth={sw} strokeLinecap="round" />
          <Rect x={4} y={6} width={16} height={16} rx={2} stroke={color} strokeWidth={sw} />
          <Path d="M12 10v8M8 14h8" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'records':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke={color} strokeWidth={sw} />
          <Path d="M14 2v6h6M8 13h8M8 17h5" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'sos':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={sw} />
          <Path d="M12 7v5l3 3" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'ambulance':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={1} y={6} width={16} height={10} rx={1} stroke={color} strokeWidth={sw} />
          <Path d="M17 10h4l2 4v2h-6" stroke={color} strokeWidth={sw} />
          <Circle cx={6} cy={18} r={2} stroke={color} strokeWidth={sw} />
          <Circle cx={18} cy={18} r={2} stroke={color} strokeWidth={sw} />
          <Path d="M12 9v4M10 11h4" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'wearables':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={6} y={6} width={12} height={14} rx={3} stroke={color} strokeWidth={sw} />
          <Path d="M9 6V4a3 3 0 016 0v2" stroke={color} strokeWidth={sw} />
          <Circle cx={12} cy={13} r={2} stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'ai':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={sw} />
          <Path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'family':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={9} cy={7} r={3} stroke={color} strokeWidth={sw} />
          <Circle cx={17} cy={9} r={2.5} stroke={color} strokeWidth={sw} />
          <Path d="M2 20c0-3 3-5.5 7-5.5S16 17 16 17s3 2.5 5 2.5" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'bp-monitor':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={4} y={4} width={16} height={12} rx={2} stroke={color} strokeWidth={sw} />
          <Path d="M8 14l2-3 2 2 4-5" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'glucometer':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={5} y={3} width={14} height={18} rx={2} stroke={color} strokeWidth={sw} />
          <Path d="M9 9h6M9 13h4" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'oxygen':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={8} stroke={color} strokeWidth={sw} />
          <Path d="M8 12h8" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'wheelchair':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={8} cy={18} r={3} stroke={color} strokeWidth={sw} />
          <Circle cx={18} cy={18} r={2} stroke={color} strokeWidth={sw} />
          <Path d="M8 15V8h6l3 7" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'hospital-bed':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M2 16h20M4 16V8h12v8M4 12h16" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'nebulizer':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M8 4h8v12a4 4 0 01-8 0V4z" stroke={color} strokeWidth={sw} />
          <Path d="M10 20h4" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'ecg':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path
            d="M2 12H6L8 6L12 18L16 8L18 12H22"
            stroke={color}
            strokeWidth={sw}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'home':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M3 11l9-8 9 8M5 10v10h14V10" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'calendar':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={3} y={4} width={18} height={18} rx={2} stroke={color} strokeWidth={sw} />
          <Path d="M3 10h18M8 2v4M16 2v4" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'chart':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M4 20V10M10 20V4M16 20v-8M22 20H2" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'person':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={8} r={4} stroke={color} strokeWidth={sw} />
          <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={color} strokeWidth={sw} />
        </Svg>
      );
    case 'insurance':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 3L4 7v6c0 5 3.5 8.5 8 10 3.5-1.5 8-5 8-10V7l-8-4z"
            stroke={color}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <Path d="M9 12l2 2 4-4" stroke={color} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    default:
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={sw} />
        </Svg>
      );
  }
}
