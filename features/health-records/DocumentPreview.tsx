import { View, Pressable } from 'react-native';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

import { Text, Button, DetailRow } from '@/components/ui';
import { formatLongDate } from '@/utils/date';
import { VAULT_COLORS } from '@/constants/healthRecords';
import type { HealthDocument, RecordFileType } from '@/types/healthRecords';

const previewColors: Record<RecordFileType, { bg: string; accent: string }> = {
  pdf: { bg: '#FCE8E6', accent: '#D93025' },
  image: { bg: '#E8F0FE', accent: '#1A73E8' },
  dicom: { bg: '#F3E8FD', accent: '#9334E6' },
};

function PreviewPlaceholder({ fileType }: { fileType: RecordFileType }) {
  const colors = previewColors[fileType];

  return (
    <View
      className="items-center justify-center rounded-2xl"
      style={{
        height: 320,
        backgroundColor: colors.bg,
        borderWidth: 1,
        borderColor: `${colors.accent}30`,
      }}
    >
      {fileType === 'pdf' && (
        <Svg width={80} height={80} viewBox="0 0 24 24" fill="none">
          <Path
            d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"
            stroke={colors.accent}
            strokeWidth={1.5}
          />
          <Path d="M14 2v6h6M8 13h8M8 17h5" stroke={colors.accent} strokeWidth={1.5} />
        </Svg>
      )}
      {fileType === 'image' && (
        <Svg width={80} height={80} viewBox="0 0 24 24" fill="none">
          <Rect x={3} y={3} width={18} height={18} rx={2} stroke={colors.accent} strokeWidth={1.5} />
          <Circle cx={8.5} cy={8.5} r={1.5} fill={colors.accent} />
          <Path d="M21 15l-5-5L5 21" stroke={colors.accent} strokeWidth={1.5} />
        </Svg>
      )}
      {fileType === 'dicom' && (
        <Svg width={80} height={80} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={9} stroke={colors.accent} strokeWidth={1.5} />
          <Path d="M12 3v18M3 12h18" stroke={colors.accent} strokeWidth={1.5} />
          <Circle cx={12} cy={12} r={4} stroke={colors.accent} strokeWidth={1.5} />
        </Svg>
      )}
      <Text variant="caption" style={{ color: colors.accent, marginTop: 16, fontWeight: '600' }}>
        Document Preview
      </Text>
      <Text variant="caption" color="muted" className="mt-1">
        Tap to view full document
      </Text>
    </View>
  );
}

interface DocumentPreviewProps {
  document: HealthDocument;
  onShare: () => void;
  onDownload?: () => void;
}

export function DocumentPreview({ document, onShare, onDownload }: DocumentPreviewProps) {
  const colors = previewColors[document.fileType];

  return (
    <View>
      <PreviewPlaceholder fileType={document.fileType} />

      <View
        className="mt-5 rounded-2xl p-4"
        style={{
          backgroundColor: VAULT_COLORS.surface,
          borderWidth: 1,
          borderColor: VAULT_COLORS.border,
        }}
      >
        <Text variant="h4">{document.title}</Text>

        <View className="mt-4 gap-3">
          <DetailRow label="Provider" value={document.provider} />
          <DetailRow label="Uploaded by" value={document.uploadedBy} />
          <DetailRow label="Date" value={formatLongDate(document.uploadedAt)} />
          <DetailRow label="File size" value={document.fileSize} />
          {document.pages && <DetailRow label="Pages" value={String(document.pages)} />}
        </View>

        {document.description && (
          <View className="mt-4 rounded-xl p-3" style={{ backgroundColor: VAULT_COLORS.background }}>
            <Text variant="caption" color="muted">
              {document.description}
            </Text>
          </View>
        )}

        {document.tags.length > 0 && (
          <View className="mt-4 flex-row flex-wrap gap-2">
            {document.tags.map((tag) => (
              <View
                key={tag}
                className="rounded-full px-3 py-1"
                style={{ backgroundColor: colors.bg }}
              >
                <Text variant="caption" style={{ color: colors.accent, fontWeight: '600' }}>
                  {tag}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View className="mt-5 flex-row gap-3">
        <View className="flex-1">
          <Button title="Share" variant="outline" onPress={onShare} fullWidth />
        </View>
        <View className="flex-1">
          <Button
            title="Download"
            variant="primary"
            onPress={onDownload}
            fullWidth
          />
        </View>
      </View>
    </View>
  );
}
