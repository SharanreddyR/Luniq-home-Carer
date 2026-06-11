import { View, Pressable } from 'react-native';

import { Text } from '@/components/ui';
import { useResponsive } from '@/hooks/useResponsive';
import type { RecordFolder } from '@/types/healthRecords';

function formatUpdated(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

interface FolderGridProps {
  folders: RecordFolder[];
  onFolderPress: (folderId: string) => void;
}

export function FolderGrid({ folders, onFolderPress }: FolderGridProps) {
  const { isTablet } = useResponsive();
  const itemWidth = isTablet ? '31%' : '47.5%';

  return (
    <View className="flex-row flex-wrap gap-3">
      {folders.map((folder) => (
        <Pressable
          key={folder.id}
          onPress={() => onFolderPress(folder.id)}
          className="active:opacity-85"
          accessibilityRole="button"
          accessibilityLabel={`${folder.name}, ${folder.documentCount} files`}
          style={{ width: itemWidth }}
        >
          <View
            className="rounded-2xl p-4"
            style={{
              backgroundColor: folder.bgColor,
              borderWidth: 1,
              borderColor: `${folder.color}20`,
            }}
          >
            <View
              className="mb-3 h-12 w-12 items-center justify-center rounded-xl"
              style={{ backgroundColor: `${folder.color}18` }}
            >
              <Text style={{ fontSize: 26 }}>{folder.icon}</Text>
            </View>
            <Text
              variant="label"
              numberOfLines={2}
              style={{ color: folder.color, fontWeight: '700' }}
            >
              {folder.name}
            </Text>
            <Text variant="caption" style={{ color: folder.color, opacity: 0.75, marginTop: 4 }}>
              {folder.documentCount} {folder.documentCount === 1 ? 'file' : 'files'}
            </Text>
            <Text variant="caption" style={{ color: folder.color, opacity: 0.55, marginTop: 2 }}>
              {formatUpdated(folder.lastUpdated)}
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}
