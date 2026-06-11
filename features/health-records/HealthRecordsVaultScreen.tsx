import { useState } from 'react';
import { View, Pressable, Alert } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import {
  Screen,
  Text,
  SearchInput,
  SectionHeader,
  EmptyState,
} from '@/components/ui';
import { ScreenHeader } from '@/components/layout';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import { QueryBoundary } from '@/components/providers/QueryBoundary';
import { ROUTES } from '@/constants/routes';
import { VAULT_COLORS } from '@/constants/healthRecords';
import { useHealthRecordsVault } from '@/hooks/useHealthRecords';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import { useQueryScreen } from '@/hooks/useQueryScreen';
import { filterDocuments } from '@/services/healthRecordsService';
import type { RecordDateFilter, RecordFileType, RecordFolderId } from '@/types/healthRecords';
import { FolderGrid } from './FolderGrid';
import { DocumentListItem } from './DocumentListItem';
import { RecordFilterBar } from './RecordFilterBar';
import { UploadSheet } from './UploadSheet';

function UploadFab({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="absolute bottom-6 right-4 active:opacity-90"
      style={{
        width: 56,
        height: 56,
        borderRadius: 16,
        backgroundColor: VAULT_COLORS.upload,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
      }}
    >
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M12 5v14M5 12h14" stroke="#FFF" strokeWidth={2.5} strokeLinecap="round" />
      </Svg>
    </Pressable>
  );
}

export function HealthRecordsVaultScreen() {
  const router = useTypedRouter();
  const { data: vault, isLoading, isError, refetch, isRefetching } = useHealthRecordsVault();
  const query = useQueryScreen({ isLoading, isError, isFetching: isRefetching, refetch });

  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState<RecordDateFilter>('all');
  const [fileType, setFileType] = useState<RecordFileType | null>(null);
  const [folderFilter, setFolderFilter] = useState<RecordFolderId | null>(null);
  const [uploadVisible, setUploadVisible] = useState(false);

  const filteredDocs = vault ? filterDocuments(vault.documents, {
    search,
    folderId: folderFilter,
    fileType,
    dateFilter,
  }) : [];

  const recentDocs = vault?.recentDocumentIds
    .map((id) => vault.documents.find((d) => d.id === id))
    .filter(Boolean);

  const activeFolder = folderFilter && vault
    ? vault.folders.find((f) => f.id === folderFilter)
    : null;

  const showFolders = !search && !folderFilter && fileType === null && dateFilter === 'all';

  return (
    <View className="flex-1" style={{ backgroundColor: VAULT_COLORS.background }}>
      <Screen
        style={{ backgroundColor: VAULT_COLORS.background }}
        onRefresh={query.onRefresh}
        refreshing={query.refreshing}
        className="pb-24"
      >
        <QueryBoundary
          isLoading={query.showLoading}
          isError={query.showError}
          onRetry={query.onRetry}
          loadingMessage="Loading health records..."
        >
        {vault && (
        <>
        <ScreenHeader
          title="Health Records"
          subtitle={vault.patientName}
          onBack={() => router.back()}
        />

        {/* Storage bar */}
        <AnimatedSection index={0} className="mb-5 mt-3">
          <View
            className="rounded-2xl p-4"
            style={{
              backgroundColor: VAULT_COLORS.surface,
              borderWidth: 1,
              borderColor: VAULT_COLORS.border,
            }}
          >
            <View className="flex-row items-center justify-between">
              <View>
                <Text variant="label">{vault.totalDocuments} documents</Text>
                <Text variant="caption" color="muted">
                  {vault.storageUsed} of {vault.storageTotal} used
                </Text>
              </View>
              <View
                className="rounded-full px-3 py-1"
                style={{ backgroundColor: VAULT_COLORS.primaryLight }}
              >
                <Text variant="caption" style={{ color: VAULT_COLORS.primary, fontWeight: '700' }}>
                  🔒 Encrypted
                </Text>
              </View>
            </View>
            <View
              className="mt-3 h-2 overflow-hidden rounded-full"
              style={{ backgroundColor: VAULT_COLORS.searchBg }}
            >
              <View
                className="h-full rounded-full"
                style={{ width: '37%', backgroundColor: VAULT_COLORS.primary }}
              />
            </View>
          </View>
        </AnimatedSection>

        {/* Search */}
        <AnimatedSection index={1} className="mb-4">
          <SearchInput
            placeholder="Search records, providers, tags..."
            value={search}
            onChangeText={setSearch}
            onClear={() => setSearch('')}
          />
        </AnimatedSection>

        {/* Filters */}
        <AnimatedSection index={2} className="mb-6">
          <RecordFilterBar
            selectedDate={dateFilter}
            selectedFileType={fileType}
            selectedFolder={folderFilter}
            onDateChange={setDateFilter}
            onFileTypeChange={setFileType}
            onFolderClear={() => setFolderFilter(null)}
            folderLabel={activeFolder?.name}
          />
        </AnimatedSection>

        {/* Folder Grid */}
        {showFolders && (
          <AnimatedSection index={3} className="mb-8">
            <SectionHeader title="Folders" subtitle="Organized by record type" />
            <FolderGrid
              folders={vault.folders}
              onFolderPress={(id) => {
                router.push(ROUTES.HEALTH_RECORDS_FOLDER(id));
              }}
            />
          </AnimatedSection>
        )}

        {/* Recent or filtered documents */}
        <AnimatedSection index={4}>
          <SectionHeader
            title={
              folderFilter
                ? activeFolder?.name ?? 'Documents'
                : search
                  ? 'Search Results'
                  : 'Recent Documents'
            }
            subtitle={
              filteredDocs.length > 0
                ? `${filteredDocs.length} ${filteredDocs.length === 1 ? 'file' : 'files'}`
                : undefined
            }
          />

          {filteredDocs.length === 0 ? (
            <EmptyState
              variant="search"
              title="No records found"
              description="Try adjusting your search or filters"
            />
          ) : (
            (search || folderFilter || fileType || dateFilter !== 'all'
              ? filteredDocs
              : (recentDocs ?? [])
            ).map((doc) =>
              doc ? (
                <DocumentListItem
                  key={doc.id}
                  document={doc}
                  onPress={(id) =>
                    router.push(ROUTES.HEALTH_RECORDS_DOCUMENT(id))
                  }
                />
              ) : null,
            )
          )}
        </AnimatedSection>
        </>
        )}
        </QueryBoundary>
      </Screen>

      <UploadFab onPress={() => setUploadVisible(true)} />

      <UploadSheet
        visible={uploadVisible}
        onClose={() => setUploadVisible(false)}
        onSelect={(optionId) => {
          Alert.alert(
            'Upload Started',
            `Preparing ${optionId} upload. Your document will be securely stored in the vault.`,
            [{ text: 'OK' }],
          );
        }}
      />
    </View>
  );
}
