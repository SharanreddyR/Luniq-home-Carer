import { View, Pressable } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import { Text } from '@/components/ui';
import { VAULT_COLORS } from '@/constants/healthRecords';
import { formatShortDate } from '@/utils/date';
import type { HealthDocument, RecordFileType } from '@/types/healthRecords';

const fileTypeConfig: Record<
  RecordFileType,
  { label: string; color: string; bg: string }
> = {
  pdf: { label: 'PDF', color: '#D93025', bg: '#FCE8E6' },
  image: { label: 'IMG', color: '#1A73E8', bg: '#E8F0FE' },
  dicom: { label: 'DICOM', color: '#9334E6', bg: '#F3E8FD' },
};

function FileIcon({ type, color }: { type: RecordFileType; color: string }) {
  if (type === 'image') {
    return (
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Rect x={3} y={3} width={18} height={18} rx={2} stroke={color} strokeWidth={2} />
        <Path d="M8 14l3-3 2 2 4-4" stroke={color} strokeWidth={2} strokeLinecap="round" />
      </Svg>
    );
  }
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"
        stroke={color}
        strokeWidth={2}
      />
      <Path d="M14 2v6h6" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

interface DocumentListItemProps {
  document: HealthDocument;
  onPress: (id: string) => void;
}

export function DocumentListItem({ document, onPress }: DocumentListItemProps) {
  const config = fileTypeConfig[document.fileType];

  return (
    <Pressable
      onPress={() => onPress(document.id)}
      className="active:opacity-80"
    >
      <View
        className="mb-2 flex-row items-center rounded-xl p-3.5"
        style={{
          backgroundColor: VAULT_COLORS.surface,
          borderWidth: 1,
          borderColor: VAULT_COLORS.border,
        }}
      >
        <View
          className="mr-3 h-11 w-11 items-center justify-center rounded-lg"
          style={{ backgroundColor: config.bg }}
        >
          <FileIcon type={document.fileType} color={config.color} />
        </View>
        <View className="flex-1">
          <Text variant="label" numberOfLines={1}>
            {document.title}
          </Text>
          <Text variant="caption" color="muted" numberOfLines={1} className="mt-0.5">
            {document.provider} · {formatShortDate(document.uploadedAt)}
          </Text>
          <View className="mt-1.5 flex-row items-center gap-2">
            <View
              className="rounded px-1.5 py-0.5"
              style={{ backgroundColor: config.bg }}
            >
              <Text variant="caption" style={{ color: config.color, fontWeight: '700', fontSize: 10 }}>
                {config.label}
              </Text>
            </View>
            <Text variant="caption" color="muted">
              {document.fileSize}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
