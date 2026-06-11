import { ScrollView, View } from 'react-native';

import { DATE_FILTER_OPTIONS, FILE_TYPE_OPTIONS } from '@/constants/healthRecords';
import type { RecordDateFilter, RecordFileType, RecordFolderId } from '@/types/healthRecords';
import { VaultFilterChip } from './VaultFilterChip';

interface RecordFilterBarProps {
  selectedDate: RecordDateFilter;
  selectedFileType: RecordFileType | null;
  selectedFolder: RecordFolderId | null;
  onDateChange: (filter: RecordDateFilter) => void;
  onFileTypeChange: (type: RecordFileType | null) => void;
  onFolderClear: () => void;
  folderLabel?: string;
}

export function RecordFilterBar({
  selectedDate,
  selectedFileType,
  selectedFolder,
  onDateChange,
  onFileTypeChange,
  onFolderClear,
  folderLabel,
}: RecordFilterBarProps) {
  return (
    <View className="gap-3">
      {selectedFolder && folderLabel && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row gap-2">
            <VaultFilterChip
              label={`📁 ${folderLabel} ✕`}
              selected
              onPress={onFolderClear}
            />
          </View>
        </ScrollView>
      )}

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View className="flex-row gap-2 pr-4">
          {DATE_FILTER_OPTIONS.map((option) => (
            <VaultFilterChip
              key={option.id}
              label={option.label}
              selected={selectedDate === option.id}
              onPress={() => onDateChange(option.id)}
            />
          ))}
        </View>
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View className="flex-row gap-2 pr-4">
          <VaultFilterChip
            label="All Types"
            selected={selectedFileType === null}
            onPress={() => onFileTypeChange(null)}
          />
          {FILE_TYPE_OPTIONS.map((option) => (
            <VaultFilterChip
              key={option.id}
              label={option.label}
              selected={selectedFileType === option.id}
              onPress={() => onFileTypeChange(option.id)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
