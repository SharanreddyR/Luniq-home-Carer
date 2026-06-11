import { useState } from 'react';
import { View, Pressable, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Screen, Text, LoadingState, EmptyState } from '@/components/ui';
import { VAULT_COLORS } from '@/constants/healthRecords';
import { useHealthRecordDocument } from '@/hooks/useHealthRecords';
import { DocumentPreview } from './DocumentPreview';
import { ShareSheet } from './ShareSheet';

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

function ShareIcon({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v14"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function DocumentDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: document, isLoading } = useHealthRecordDocument(id ?? '');
  const [shareVisible, setShareVisible] = useState(false);

  if (isLoading) {
    return (
      <Screen style={{ backgroundColor: VAULT_COLORS.background }}>
        <LoadingState message="Loading document..." fullScreen />
      </Screen>
    );
  }

  if (!document) {
    return (
      <Screen style={{ backgroundColor: VAULT_COLORS.background }}>
        <EmptyState
          title="Document not found"
          actionLabel="Go Back"
          onAction={() => router.back()}
        />
      </Screen>
    );
  }

  return (
    <Screen style={{ backgroundColor: VAULT_COLORS.background }}>
      <View
        className="mb-4 flex-row items-center justify-between"
        style={{ paddingTop: insets.top > 0 ? 0 : 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
          style={{ backgroundColor: VAULT_COLORS.surface }}
        >
          <BackIcon color={VAULT_COLORS.text} />
        </Pressable>
        <Text variant="h4" className="flex-1 text-center" numberOfLines={1}>
          Preview
        </Text>
        <Pressable
          onPress={() => setShareVisible(true)}
          className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
          style={{ backgroundColor: VAULT_COLORS.surface }}
        >
          <ShareIcon color={VAULT_COLORS.primary} />
        </Pressable>
      </View>

      <DocumentPreview
        document={document}
        onShare={() => setShareVisible(true)}
        onDownload={() => {
          Alert.alert('Downloaded', `"${document.title}" saved to your device.`, [
            { text: 'OK' },
          ]);
        }}
      />

      <ShareSheet
        visible={shareVisible}
        document={document}
        onClose={() => setShareVisible(false)}
      />
    </Screen>
  );
}
