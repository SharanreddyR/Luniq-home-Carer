import { useState } from 'react';
import { View, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Screen,
  Text,
  SearchInput,
  SectionHeader,
  LoadingState,
  EmptyState,
} from '@/components/ui';
import { VAULT_COLORS, HEALTH_RECORDS_ROUTES } from '@/constants/healthRecords';
import { useHealthRecordsVault } from '@/hooks/useHealthRecords';
import { filterDocuments } from '@/services/healthRecordsService';
import type { RecordDateFilter, RecordFileType, RecordFolderId } from '@/types/healthRecords';
import { DocumentListItem } from './DocumentListItem';
import { RecordFilterBar } from './RecordFilterBar';
import { UploadSheet } from './UploadSheet';

function BackIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 12H5M12 19l-7-7 7-7"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function FolderDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: vault, isLoading } = useHealthRecordsVault();

  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState<RecordDateFilter>('all');
  const [fileType, setFileType] = useState<RecordFileType | null>(null);
  const [uploadVisible, setUploadVisible] = useState(false);

  if (isLoading || !vault) {
    return (
      <Screen style={{ backgroundColor: VAULT_COLORS.background }}>
        <LoadingState message="Loading folder..." fullScreen />
      </Screen>
    );
  }

  const folder = vault.folders.find((f) => f.id === id);
  if (!folder) {
    return (
      <Screen style={{ backgroundColor: VAULT_COLORS.background }}>
        <EmptyState
          title="Folder not found"
          actionLabel="Go Back"
          onAction={() => router.back()}
        />
      </Screen>
    );
  }

  const filteredDocs = filterDocuments(vault.documents, {
    search,
    folderId: id as RecordFolderId,
    fileType,
    dateFilter,
  });

  return (
    <Screen style={{ backgroundColor: VAULT_COLORS.background }}>
      <View
        className="flex-row items-center justify-between pb-4"
        style={{ paddingTop: insets.top > 0 ? 0 : 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
          style={{ backgroundColor: VAULT_COLORS.surface }}
        >
          <BackIcon color={VAULT_COLORS.text} />
        </Pressable>
        <View className="flex-1 items-center">
          <Text variant="h4">{folder.name}</Text>
          <Text variant="caption" color="muted">
            {folder.documentCount} files
          </Text>
        </View>
        <Pressable
          onPress={() => setUploadVisible(true)}
          className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
          style={{ backgroundColor: folder.bgColor }}
        >
          <Text style={{ fontSize: 20 }}>+</Text>
        </Pressable>
      </View>

      <View
        className="mb-5 flex-row items-center rounded-2xl p-4"
        style={{ backgroundColor: folder.bgColor }}
      >
        <Text style={{ fontSize: 36, marginRight: 12 }}>{folder.icon}</Text>
        <View className="flex-1">
          <Text variant="label" style={{ color: folder.color, fontWeight: '700' }}>
            {folder.name}
          </Text>
          <Text variant="caption" style={{ color: folder.color, opacity: 0.7 }}>
            Secure healthcare documents
          </Text>
        </View>
      </View>

      <SearchInput
        placeholder={`Search in ${folder.name}...`}
        value={search}
        onChangeText={setSearch}
        onClear={() => setSearch('')}
        className="mb-4"
      />

      <RecordFilterBar
        selectedDate={dateFilter}
        selectedFileType={fileType}
        selectedFolder={null}
        onDateChange={setDateFilter}
        onFileTypeChange={setFileType}
        onFolderClear={() => {}}
      />

      <SectionHeader
        title="Documents"
        subtitle={`${filteredDocs.length} files`}
        className="mt-6"
      />

      {filteredDocs.length === 0 ? (
        <EmptyState
          variant="health"
          title="No documents"
          description="Upload a record to this folder"
          actionLabel="Upload"
          onAction={() => setUploadVisible(true)}
        />
      ) : (
        filteredDocs.map((doc) => (
          <DocumentListItem
            key={doc.id}
            document={doc}
            onPress={(docId) =>
              router.push(HEALTH_RECORDS_ROUTES.DOCUMENT(docId) as never)
            }
          />
        ))
      )}

      <UploadSheet
        visible={uploadVisible}
        onClose={() => setUploadVisible(false)}
        onSelect={() => setUploadVisible(false)}
      />
    </Screen>
  );
}
